package com.facebook.react.bridge;
/** Minimal stub matching RN 0.76 NativeModule surface for sandbox typecheck. */
public interface NativeModule {
  String getName();
  void invalidate();
  default void onCatalystInstanceDestroy() {}
}
