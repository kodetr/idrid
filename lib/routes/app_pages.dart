import 'package:get/route_manager.dart';
import 'package:idrid/presentation/screens/menu_screen.dart';
import 'package:idrid/presentation/screens/image_screen.dart';
import 'package:idrid/presentation/screens/splesh_screen.dart';

part 'app_routes.dart';

class AppPages {
  AppPages._();

  static const INITIAL = Routes.SPLASH;

  static final routes = [
    GetPage(
      name: _Paths.SPLASH,
      page: () => const SplashPage(),
    ),
    GetPage(
      name: _Paths.MENU,
      page: () => const MenuPage(),
    ),
    GetPage(
      name: _Paths.IMAGE,
      page: () => const ImageScreen(),
    ),
   
  ];
}
