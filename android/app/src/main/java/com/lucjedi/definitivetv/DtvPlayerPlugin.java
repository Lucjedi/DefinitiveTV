package com.lucjedi.definitivetv;

import android.app.UiModeManager;
import android.content.Context;
import android.content.pm.PackageManager;
import android.content.res.Configuration;
import android.graphics.Color;
import android.graphics.Rect;
import android.os.Handler;
import android.os.Looper;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.webkit.WebView;
import android.widget.FrameLayout;

import androidx.annotation.NonNull;
import androidx.annotation.OptIn;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.media3.common.C;
import androidx.media3.common.Format;
import androidx.media3.common.MediaItem;
import androidx.media3.common.MimeTypes;
import androidx.media3.common.PlaybackException;
import androidx.media3.common.Player;
import androidx.media3.common.TrackSelectionOverride;
import androidx.media3.common.TrackSelectionParameters;
import androidx.media3.common.Tracks;
import androidx.media3.common.text.Cue;
import androidx.media3.common.text.CueGroup;
import androidx.media3.common.util.UnstableApi;
import androidx.media3.datasource.DefaultHttpDataSource;
import androidx.media3.exoplayer.DefaultLoadControl;
import androidx.media3.exoplayer.DefaultRenderersFactory;
import androidx.media3.exoplayer.ExoPlayer;
import androidx.media3.exoplayer.source.DefaultMediaSourceFactory;
import androidx.media3.extractor.DefaultExtractorsFactory;
import androidx.media3.extractor.ts.DefaultTsPayloadReaderFactory;
import androidx.media3.ui.AspectRatioFrameLayout;
import androidx.media3.ui.PlayerView;

import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.util.ArrayList;
import java.util.List;

/**
 * Player nativo do DefinitiveTV no Android (ExoPlayer / Media3).
 * O vídeo fica numa camada por baixo do WebView; a página fica transparente onde o vídeo aparece.
 * Eventos para o JavaScript: "event" com { type, gen, ... }.
 */
@OptIn(markerClass = UnstableApi.class)
@CapacitorPlugin(name = "DtvPlayer")
public class DtvPlayerPlugin extends Plugin {

    private static final String UA = "DefinitiveTV/1.1 (Android)";

    private final Handler main = new Handler(Looper.getMainLooper());
    private FrameLayout container;
    private PlayerView view;
    private ExoPlayer player;
    private int gen = 0;
    private boolean firstReady = false;
    private boolean wasPlaying = false;
    private int rx = 0, ry = 0, rw = -1, rh = -1;
    private boolean fill = false;
    private boolean kbResize = true;
    private float cropPct = 0f;
    private final List<Tracks.Group> audioGroups = new ArrayList<>();
    private final List<Tracks.Group> textGroups = new ArrayList<>();

    private final Runnable ticker = new Runnable() {
        @Override
        public void run() {
            if (player != null) {
                long pos = player.getCurrentPosition();
                long dur = player.getDuration();
                JSObject ev = event("time");
                ev.put("ms", Math.max(0, pos));
                ev.put("dur", dur == C.TIME_UNSET ? 0 : Math.max(0, dur));
                send(ev);
            }
            main.postDelayed(this, 500);
        }
    };

    @Override
    public void load() {
        main.post(() -> {
            WebView wv = getBridge().getWebView();
            wv.setBackgroundColor(Color.TRANSPARENT);
            ViewGroup parent = (ViewGroup) wv.getParent();
            container = new FrameLayout(getContext());
            container.setBackgroundColor(Color.BLACK);
            container.setFocusable(false);
            container.setDescendantFocusability(ViewGroup.FOCUS_BLOCK_DESCENDANTS);
            parent.addView(container, 0, new ViewGroup.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));

            view = (PlayerView) LayoutInflater.from(getContext()).inflate(R.layout.dtv_player_view, container, false);
            view.setUseController(false);
            view.setFocusable(false);
            view.setFocusableInTouchMode(false);
            view.setClickable(false);
            view.setShutterBackgroundColor(Color.BLACK);
            view.setKeepContentOnPlayerReset(false);
            if (view.getSubtitleView() != null) view.getSubtitleView().setVisibility(View.GONE);
            view.setVisibility(View.GONE);
            /* corte da borda de baixo: refaz sempre que o vídeo muda de tamanho */
            View sv0 = view.getVideoSurfaceView();
            if (sv0 != null) sv0.addOnLayoutChangeListener((v, l, t, r, b, ol, ot, or, ob) -> applyCrop());
            container.addView(view, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
            main.postDelayed(ticker, 500);

            /* tela cheia de verdade: sem margens da câmera/barras. Só o teclado, se escolhido, diminui a área do app */
            View root = getActivity().getWindow().getDecorView();
            ViewCompat.setOnApplyWindowInsetsListener(root, (v, insets) -> {
                Insets ime = insets.getInsets(WindowInsetsCompat.Type.ime());
                boolean kb = insets.isVisible(WindowInsetsCompat.Type.ime());
                v.setPadding(0, 0, 0, kbResize && kb ? ime.bottom : 0);
                return insets;
            });
            root.requestApplyInsets();
        });
    }

    /* ---------- chamadas do JavaScript ---------- */

    @PluginMethod
    public void open(PluginCall call) {
        final String url = call.getString("url");
        if (url == null || url.isEmpty()) { call.reject("url vazia"); return; }
        final int g = (int) num(call, "gen", 0);
        final long startAt = num(call, "startAt", 0);
        final int bufPlay = (int) num(call, "bufPlay", 0);
        final int bufResume = (int) num(call, "bufResume", 0);
        final float speed = speed(call);
        main.post(() -> {
            release();
            gen = g;
            firstReady = false;
            audioGroups.clear();
            textGroups.clear();

            DefaultLoadControl.Builder lc = new DefaultLoadControl.Builder();
            if (bufPlay > 0) {
                int play = bufPlay * 1000, resume = Math.max(bufResume * 1000, play);
                int min = Math.max(15000, resume), max = Math.max(50000, min * 2);
                lc.setBufferDurationsMs(min, max, play, resume);
            }
            DefaultHttpDataSource.Factory http = new DefaultHttpDataSource.Factory()
                    .setUserAgent(UA)
                    .setAllowCrossProtocolRedirects(true)
                    .setConnectTimeoutMs(15000)
                    .setReadTimeoutMs(20000);
            DefaultExtractorsFactory ex = new DefaultExtractorsFactory()
                    .setTsExtractorFlags(DefaultTsPayloadReaderFactory.FLAG_ALLOW_NON_IDR_KEYFRAMES
                            | DefaultTsPayloadReaderFactory.FLAG_DETECT_ACCESS_UNITS);
            DefaultRenderersFactory rf = new DefaultRenderersFactory(getContext()).setEnableDecoderFallback(true);

            player = new ExoPlayer.Builder(getContext(), rf)
                    .setLoadControl(lc.build())
                    .setMediaSourceFactory(new DefaultMediaSourceFactory(http, ex))
                    .build();
            /* legendas começam desligadas; o app liga conforme a preferência */
            player.setTrackSelectionParameters(player.getTrackSelectionParameters().buildUpon()
                    .setTrackTypeDisabled(C.TRACK_TYPE_TEXT, true).build());
            player.addListener(listener);
            if (speed != 1f) player.setPlaybackSpeed(speed);

            MediaItem.Builder mi = new MediaItem.Builder().setUri(url);
            String low = url.toLowerCase();
            if (low.contains(".m3u8")) mi.setMimeType(MimeTypes.APPLICATION_M3U8);

            if (view != null) {
                view.setPlayer(player);
                view.setVisibility(View.VISIBLE);
                applyRect();
            }
            if (startAt > 0) player.setMediaItem(mi.build(), startAt);
            else player.setMediaItem(mi.build());
            player.setPlayWhenReady(true);
            player.prepare();
            call.resolve();
        });
    }

    @PluginMethod
    public void stop(PluginCall call) {
        main.post(() -> { release(); call.resolve(); });
    }

    @PluginMethod
    public void pause(PluginCall call) {
        main.post(() -> { if (player != null) player.pause(); call.resolve(); });
    }

    @PluginMethod
    public void resume(PluginCall call) {
        main.post(() -> { if (player != null) player.play(); call.resolve(); });
    }

    @PluginMethod
    public void seek(PluginCall call) {
        final long ms = num(call, "ms", 0);
        main.post(() -> { if (player != null) player.seekTo(Math.max(0, ms)); call.resolve(); });
    }

    /* velocidade dos filmes/séries (o ExoPlayer ajusta o som sem mudar o tom) */
    @PluginMethod
    public void setSpeed(PluginCall call) {
        final float speed = speed(call);
        main.post(() -> { if (player != null) player.setPlaybackSpeed(speed); call.resolve(); });
    }

    @PluginMethod
    public void setRect(PluginCall call) {
        final int x = (int) num(call, "x", 0), y = (int) num(call, "y", 0);
        final int w = (int) num(call, "w", -1), h = (int) num(call, "h", -1);
        final boolean f = Boolean.TRUE.equals(call.getBoolean("fill", false));
        main.post(() -> {
            /* só mexe na tela se o tamanho mudou de verdade */
            if (rx != x || ry != y || rw != w || rh != h || fill != f) { rx = x; ry = y; rw = w; rh = h; fill = f; applyRect(); }
            call.resolve();
        });
    }

    @PluginMethod
    public void selectAudio(PluginCall call) {
        final int id = (int) num(call, "id", 0);
        main.post(() -> {
            if (player != null && id >= 0 && id < audioGroups.size()) {
                Tracks.Group g = audioGroups.get(id);
                player.setTrackSelectionParameters(player.getTrackSelectionParameters().buildUpon()
                        .setTrackTypeDisabled(C.TRACK_TYPE_AUDIO, false)
                        .setOverrideForType(new TrackSelectionOverride(g.getMediaTrackGroup(), 0))
                        .build());
            }
            call.resolve();
        });
    }

    @PluginMethod
    public void selectText(PluginCall call) {
        final int id = (int) num(call, "id", -1);
        main.post(() -> {
            if (player != null) {
                TrackSelectionParameters.Builder b = player.getTrackSelectionParameters().buildUpon();
                if (id >= 0 && id < textGroups.size()) {
                    Tracks.Group g = textGroups.get(id);
                    b.setTrackTypeDisabled(C.TRACK_TYPE_TEXT, false)
                            .setOverrideForType(new TrackSelectionOverride(g.getMediaTrackGroup(), 0));
                } else {
                    b.setTrackTypeDisabled(C.TRACK_TYPE_TEXT, true);
                    JSObject ev = event("cue");
                    ev.put("text", "");
                    send(ev);
                }
                player.setTrackSelectionParameters(b.build());
            }
            call.resolve();
        });
    }

    /* esconde uma tira fina embaixo do vídeo (faixa verde de alguns arquivos), sem ampliar a imagem */
    @PluginMethod
    public void setCrop(PluginCall call) {
        Object v = call.getData().opt("pct");
        final float pct = v instanceof Number ? ((Number) v).floatValue() : 0f;
        main.post(() -> { cropPct = Math.max(0f, Math.min(5f, pct)); applyCrop(); call.resolve(); });
    }

    /* o aparelho é uma TV (Android TV / Google TV)? Nela o app usa só o controle, sem o modo toque */
    @PluginMethod
    public void info(PluginCall call) {
        boolean tv = false;
        try {
            UiModeManager um = (UiModeManager) getContext().getSystemService(Context.UI_MODE_SERVICE);
            tv = um != null && um.getCurrentModeType() == Configuration.UI_MODE_TYPE_TELEVISION;
        } catch (Exception ignored) {}
        if (!tv) {
            PackageManager pm = getContext().getPackageManager();
            tv = pm.hasSystemFeature(PackageManager.FEATURE_LEANBACK) || pm.hasSystemFeature("android.software.leanback_only");
        }
        JSObject r = new JSObject();
        r.put("tv", tv);
        call.resolve(r);
    }

    /* teclado do aparelho: true = diminui a tela para caber acima dele; false = teclado por cima da tela cheia */
    @PluginMethod
    public void setKeyboard(PluginCall call) {
        final boolean resize = Boolean.TRUE.equals(call.getBoolean("resize", true));
        main.post(() -> {
            kbResize = resize;
            if (getActivity() != null) {
                getActivity().getWindow().setSoftInputMode(WindowManager.LayoutParams.SOFT_INPUT_ADJUST_RESIZE);
                getActivity().getWindow().getDecorView().requestApplyInsets();
            }
            call.resolve();
        });
    }

    /* ---------- ciclo de vida: pausa ao sair do app e volta ao retornar ---------- */

    @Override
    protected void handleOnPause() {
        main.post(() -> {
            wasPlaying = player != null && player.getPlayWhenReady();
            if (player != null) player.pause();
        });
    }

    @Override
    protected void handleOnResume() {
        main.post(() -> {
            if (player != null && wasPlaying) player.play();
            wasPlaying = false;
        });
    }

    @Override
    protected void handleOnDestroy() {
        main.removeCallbacks(ticker);
        release();
    }

    /* ---------- interno ---------- */

    /* números do JavaScript chegam como Integer, Long ou Double: lê qualquer um */
    private static long num(PluginCall call, String name, long def) {
        Object v = call.getData().opt(name);
        if (v instanceof Number) return ((Number) v).longValue();
        return def;
    }

    /* velocidade pedida pelo JavaScript, limitada ao que o ExoPlayer toca bem (1x se não vier) */
    private static float speed(PluginCall call) {
        Object v = call.getData().opt("speed");
        float s = v instanceof Number ? ((Number) v).floatValue() : 1f;
        return s > 0f ? Math.min(8f, Math.max(0.25f, s)) : 1f;
    }

    private void release() {
        if (player != null) {
            player.removeListener(listener);
            player.release();
            player = null;
        }
        if (view != null) {
            view.setPlayer(null);
            view.setVisibility(View.GONE);
        }
    }

    private void applyCrop() {
        if (view == null) return;
        View sv = view.getVideoSurfaceView();
        if (sv == null) return;
        int w = sv.getWidth(), h = sv.getHeight();
        if (cropPct <= 0f || w <= 0 || h <= 0) { sv.setClipBounds(null); return; }
        int cut = Math.max(1, Math.round(h * cropPct / 100f));
        sv.setClipBounds(new Rect(0, 0, w, h - cut));
    }

    private void applyRect() {
        if (view == null) return;
        FrameLayout.LayoutParams lp;
        if (rw > 0 && rh > 0) {
            lp = new FrameLayout.LayoutParams(rw, rh);
            lp.leftMargin = rx;
            lp.topMargin = ry;
        } else {
            lp = new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT);
        }
        view.setLayoutParams(lp);
        view.setResizeMode(fill ? AspectRatioFrameLayout.RESIZE_MODE_FILL : AspectRatioFrameLayout.RESIZE_MODE_FIT);
    }

    private JSObject event(String type) {
        JSObject ev = new JSObject();
        ev.put("type", type);
        ev.put("gen", gen);
        return ev;
    }

    private void send(JSObject ev) {
        notifyListeners("event", ev);
    }

    private void sendTracks(Tracks tracks) {
        audioGroups.clear();
        textGroups.clear();
        JSArray audio = new JSArray();
        JSArray text = new JSArray();
        int a = -1, t = -1;
        for (Tracks.Group g : tracks.getGroups()) {
            int type = g.getType();
            if (type != C.TRACK_TYPE_AUDIO && type != C.TRACK_TYPE_TEXT) continue;
            if (!g.isSupported()) continue;
            Format f = g.getTrackFormat(0);
            JSObject o = new JSObject();
            o.put("lang", f.language == null ? "" : f.language);
            o.put("name", f.label == null ? "" : f.label);
            if (type == C.TRACK_TYPE_AUDIO) {
                o.put("id", audioGroups.size());
                o.put("ch", f.channelCount == Format.NO_VALUE ? "" : String.valueOf(f.channelCount));
                if (g.isSelected()) a = audioGroups.size();
                audioGroups.add(g);
                audio.put(o);
            } else {
                o.put("id", textGroups.size());
                o.put("forced", (f.selectionFlags & C.SELECTION_FLAG_FORCED) != 0);
                if (g.isSelected()) t = textGroups.size();
                textGroups.add(g);
                text.put(o);
            }
        }
        JSObject ev = event("tracks");
        ev.put("audio", audio);
        ev.put("text", text);
        ev.put("a", a);
        ev.put("t", t);
        send(ev);
    }

    private final Player.Listener listener = new Player.Listener() {
        @Override
        public void onPlaybackStateChanged(int state) {
            if (state == Player.STATE_BUFFERING) {
                JSObject ev = event("buffering");
                ev.put("v", true);
                send(ev);
            } else if (state == Player.STATE_READY) {
                if (!firstReady) {
                    firstReady = true;
                    send(event("playing"));
                } else {
                    JSObject ev = event("buffering");
                    ev.put("v", false);
                    send(ev);
                }
            } else if (state == Player.STATE_ENDED) {
                send(event("ended"));
            }
        }

        @Override
        public void onPlayerError(@NonNull PlaybackException error) {
            /* ao vivo que ficou para trás: volta para o ponto atual sem avisar o app */
            if (error.errorCode == PlaybackException.ERROR_CODE_BEHIND_LIVE_WINDOW && player != null) {
                player.seekToDefaultPosition();
                player.prepare();
                return;
            }
            JSObject ev = event("error");
            ev.put("msg", error.getErrorCodeName());
            send(ev);
        }

        @Override
        public void onTracksChanged(@NonNull Tracks tracks) {
            sendTracks(tracks);
        }

        @Override
        public void onCues(@NonNull CueGroup cueGroup) {
            StringBuilder sb = new StringBuilder();
            for (Cue c : cueGroup.cues) {
                if (c.text == null) continue;
                if (sb.length() > 0) sb.append('\n');
                sb.append(c.text.toString());
            }
            JSObject ev = event("cue");
            ev.put("text", sb.toString());
            send(ev);
        }
    };
}
