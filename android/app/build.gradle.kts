plugins {
    id("com.android.application")
}

android {
    namespace = "org.alakhdari.app"
    compileSdk = 36

    defaultConfig {
        applicationId = "org.alakhdari.app"
        minSdk = 24
        targetSdk = 36
        // Raise both for every new upload to the Play Console.
        versionCode = 2
        versionName = "1.0.0"
    }

    buildTypes {
        release {
            isMinifyEnabled = false
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}

dependencies {
    implementation("com.google.androidbrowserhelper:androidbrowserhelper:2.5.0")
}
