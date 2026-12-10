package com.rabbithole.app;

import android.app.Activity;
import android.graphics.Color;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.content.ClipData;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.WebResourceRequest;

public class MainActivity extends Activity {
    private static final String HOME = "https://rabbithole-4s1e5z.v2.appdeploy.ai/";
    private WebView webView;

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().setStatusBarColor(Color.rgb(17, 18, 16));
        getWindow().setNavigationBarColor(Color.rgb(17, 18, 16));
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_VISIBLE);
        getWindow().clearFlags(android.view.WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS);
        webView = new WebView(this);
        webView.setBackgroundColor(Color.rgb(17, 18, 16));
        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setLoadsImagesAutomatically(true);
        settings.setJavaScriptCanOpenWindowsAutomatically(false);
        webView.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                String host = uri.getHost() == null ? "" : uri.getHost().toLowerCase();
                if ("rabbithole-4s1e5z.v2.appdeploy.ai".equals(host)) return false;
                if ("http".equals(uri.getScheme()) || "https".equals(uri.getScheme())) {
                    try { startActivity(new Intent(Intent.ACTION_VIEW, uri)); }
                    catch (Exception ignored) { }
                    return true;
                }
                return true;
            }
        });
        webView.setWebChromeClient(new WebChromeClient());
        setContentView(webView);
        boolean shared = isShareIntent(getIntent());
        if (shared) loadForIntent(getIntent());
        else if (state != null && webView.restoreState(state) == null) loadForIntent(getIntent());
        else if (state == null) loadForIntent(getIntent());
    }

    @Override protected void onSaveInstanceState(Bundle outState) {
        if (webView != null) webView.saveState(outState);
        super.onSaveInstanceState(outState);
    }

    @Override protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        loadForIntent(intent);
    }

    private boolean isShareIntent(Intent intent) {
        return intent != null && (Intent.ACTION_SEND.equals(intent.getAction())
            || Intent.ACTION_VIEW.equals(intent.getAction()));
    }

    private String sharedPayload(Intent intent) {
        if (intent == null) return "";
        StringBuilder value = new StringBuilder();
        CharSequence text = intent.getCharSequenceExtra(Intent.EXTRA_TEXT);
        if (text != null) value.append(text);
        if (value.length() == 0) {
            CharSequence subject = intent.getCharSequenceExtra(Intent.EXTRA_SUBJECT);
            if (subject != null) value.append(subject);
        }
        if (value.length() == 0 && intent.getData() != null) value.append(intent.getData().toString());
        ClipData clip = intent.getClipData();
        if (value.length() == 0 && clip != null && clip.getItemCount() > 0) {
            ClipData.Item item = clip.getItemAt(0);
            if (item.getText() != null) value.append(item.getText());
            else if (item.getUri() != null) value.append(item.getUri().toString());
        }
        if (value.length() == 0) {
            Uri stream = intent.getParcelableExtra(Intent.EXTRA_STREAM);
            if (stream != null) value.append(stream.toString());
        }
        return value.toString().trim();
    }

    private void loadForIntent(Intent intent) {
        if (webView == null) return;
        if (isShareIntent(intent)) {
            String shared = sharedPayload(intent);
            if (!shared.isEmpty()) {
                Uri destination = Uri.parse(HOME).buildUpon()
                    .appendQueryParameter("shared", shared)
                    .appendQueryParameter("share_source", "android")
                    .build();
                webView.loadUrl(destination.toString());
                return;
            }
        }
        webView.loadUrl(HOME);
    }

    @Override public void onBackPressed() {
        if (webView != null && webView.canGoBack()) webView.goBack();
        else super.onBackPressed();
    }
}