package org.alakhdari.app;

import android.content.Context;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.graphics.drawable.ColorDrawable;
import android.net.ConnectivityManager;
import android.net.Uri;
import android.net.NetworkCapabilities;
import android.os.Bundle;

/**
 * Opens al-akhdari.org in a Trusted Web Activity. The site's service worker keeps the
 * whole book on the phone, so the app works offline once it has been opened online.
 * On a very first launch without network, a short native screen asks to connect once.
 */
public class LauncherActivity extends com.google.androidbrowserhelper.trusted.LauncherActivity {
    private static final String PREFS = "akhdari";
    private static final String OPENED_ONLINE = "opened_online";

    @Override
    protected boolean shouldLaunchImmediately() {
        return false;
    }

    /** French home page, or the English one when the phone is in English (res/values-en). */
    @Override
    protected Uri getLaunchingUrl() {
        Uri data = getIntent() != null ? getIntent().getData() : null;
        if (data != null) return data; // a link to a page of the site
        return Uri.parse(getString(R.string.launch_url));
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        tryLaunch();
    }

    private void tryLaunch() {
        SharedPreferences prefs = getSharedPreferences(PREFS, MODE_PRIVATE);
        if (isOnline()) {
            prefs.edit().putBoolean(OPENED_ONLINE, true).apply();
            launchTwa();
        } else if (prefs.getBoolean(OPENED_ONLINE, false)) {
            launchTwa(); // the text is already saved by the site's service worker
        } else {
            showOfflineScreen();
        }
    }

    private void showOfflineScreen() {
        getWindow().setBackgroundDrawable(new ColorDrawable(Color.WHITE));
        setContentView(R.layout.offline);
        findViewById(R.id.retry).setOnClickListener(v -> {
            if (isOnline()) {
                getSharedPreferences(PREFS, MODE_PRIVATE).edit().putBoolean(OPENED_ONLINE, true).apply();
                launchTwa();
            }
        });
    }

    private boolean isOnline() {
        ConnectivityManager cm = (ConnectivityManager) getSystemService(Context.CONNECTIVITY_SERVICE);
        if (cm == null) return false;
        NetworkCapabilities caps = cm.getNetworkCapabilities(cm.getActiveNetwork());
        return caps != null && caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET);
    }
}
