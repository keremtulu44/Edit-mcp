package com.facebook.react.bridge;
import android.content.Context;
import android.content.ContextWrapper;
import android.app.Activity;
public class ReactApplicationContext extends ContextWrapper {
  public ReactApplicationContext(Context base) { super(base); }
  public Activity getCurrentActivity() { return null; }
  public void addActivityEventListener(ActivityEventListener listener) {}
}
