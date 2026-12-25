package com.facebook.react.bridge;
import android.app.Activity;
public abstract class ReactContextBaseJavaModule implements NativeModule {
  private final ReactApplicationContext context;
  public ReactContextBaseJavaModule(ReactApplicationContext context) { this.context=context; }
  public abstract String getName();
  protected Activity getCurrentActivity() { return context.getCurrentActivity(); }
  public ReactApplicationContext getReactApplicationContext() { return context; }
}
