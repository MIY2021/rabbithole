package com.rabbithole.app;

import android.app.Activity;
import android.graphics.Color;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

public class MainActivity extends Activity {
    private static final String HOME = "https://rabbithole-4s1e5z.v2.appdeploy.ai/";
    private WebView webView;

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().setStatusBarColor(Color.rgb(17,18,16));
        getWindow().setNavigationBarColor(Color.rgb(17,18,16));
        webView = new WebView(this);
        webView.setBackgroundColor(Color.rgb(17,18,16));
        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setLoadsImagesAutomatically(true);
        webView.setWebViewClient(new WebViewClient());
        webView.setWebChromeClient(new WebChromeClient());
        setContentView(webView);
        loadForIntent(getIntent());
    }

    @Override protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        loadForIntent(intent);
    }

    private void loadForIntent(Intent intent) {
        if (webView == null) return;
        if (intent != null && Intent.ACTION_SEND.equals(intent.getAction())) {
            String shared = intent.getStringExtra(Intent.EXTRA_TEXT);
            if (shared == null || shared.trim().isEmpty()) {
                CharSequence subject = intent.getCharSequenceExtra(Intent.EXTRA_SUBJECT);
                shared = subject == null ? "" : subject.toString();
            }
            if (shared != null && !shared.trim().isEmpty()) {
                Uri destination = Uri.parse(HOME).buildUpon()
                    .appendQueryParameter("shared", shared.trim())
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
