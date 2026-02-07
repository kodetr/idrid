part of 'app_pages.dart';

abstract class Routes {
  Routes._();
  static const SPLASH = _Paths.SPLASH;
  static const MENU = _Paths.MENU;
  static const CAMERA = _Paths.CAMERA;
  static const IMAGE = _Paths.IMAGE;
}

abstract class _Paths {
  _Paths._();
  static const SPLASH = '/splash';
  static const MENU = '/menu';
  static const CAMERA = '/camera';
  static const IMAGE = '/image';
}
