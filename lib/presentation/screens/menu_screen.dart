import 'package:flutter/material.dart';
import 'package:idrid/presentation/widgets/my_horizontal_list.dart';
import 'package:idrid/presentation/widgets/my_vertical_list.dart';
import 'package:idrid/routes/app_pages.dart';
import 'package:idrid/utils/theme.dart';
import 'package:url_launcher/url_launcher.dart';

class MenuPage extends StatefulWidget {
  const MenuPage({super.key});

  @override
  State<MenuPage> createState() => _MenuPageState();
}

class _MenuPageState extends State<MenuPage> {
  final Uri _flutterUrl = Uri.parse(
    "https://drive.google.com/file/d/1QYSlPHbcmtIFVdRsJBpIRJqtGQBtlv5R/view",
  );

  final Uri _flutterUrlKodetr = Uri.parse("https://kodetr.com");

  Future<void> _launchURL() async {
    if (!await launchUrl(_flutterUrl, mode: LaunchMode.externalApplication)) {
      throw Exception('Tidak dapat membuka link');
    }
  }

  Future<void> _launchURLKodetr() async {
    if (!await launchUrl(
      _flutterUrlKodetr,
      mode: LaunchMode.externalApplication,
    )) {
      throw Exception('Tidak dapat membuka link');
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: lightGreyColor,
      body: SafeArea(
        child: ListView(
          padding: const EdgeInsets.only(left: 20, right: 20),
          physics: const BouncingScrollPhysics(),
          children: [
            const SizedBox(height: 22),
            SizedBox(
              height: 349,
              child: ListView(
                scrollDirection: Axis.horizontal,
                physics: const BouncingScrollPhysics(),
                children: [
                  MyHorizontalList(
                    startColor: 0xFF1976D2,
                    endColor: 0xFF2196F3,
                    courseTitle: 'CREATOR',
                    courseSubTitle: 'Galih Hendro',
                    courseImage: 'assets/img2.png',
                  ),

                  MyHorizontalList(
                    startColor: 0xFF1976D2,
                    endColor: 0xFF2196F3,
                    courseTitle: 'ARTIKEL',
                    courseSubTitle: 'Neny Sulistianingsih',
                    courseImage: 'assets/img1.png',
                  ),
                ],
              ),
            ),
            const SizedBox(height: 34),
            Column(
              mainAxisAlignment: MainAxisAlignment.start,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'IDRiD',
                  style: whiteTextStyle.copyWith(
                    fontWeight: FontWeight.bold,
                    color: Colors.black,
                    fontSize: 25,
                  ),
                ),
                Text(
                  'Diabetic Retinopathy Image Dataset (IDRiD) digunakan untuk deteksi penyakit retinopati diabetik akibat diabetes yang menyebabkan kebutaan',
                  style: whiteTextStyle.copyWith(
                    fontWeight: FontWeight.w500,
                    color: const Color(0xFF9C9A9A),
                    fontSize: 14,
                  ),
                ),
              ],
            ),
            ListView(
              shrinkWrap: true,
              children: [
                MyVerticalList(
                  courseImage: 'assets/image.png',
                  courseTitle: 'Deteksi Image',
                  subTitle: 'Deteksi Menggunakan Image',
                  onPress: () {
                    Navigator.pushNamed(context, Routes.IMAGE);
                  },
                ),

                MyVerticalList(
                  courseImage: 'assets/evaluasi.png',
                  courseTitle: 'Matrix Evaluasi',
                  subTitle: 'Matrix evaluasi deteksi IDRiD',
                  onPress: () {
                    _launchURL();
                  },
                ),
                SizedBox(height: 20),
                GestureDetector(
                  onTap: () {
                    // _launchURLKodetr();
                  },
                  child: Center(
                    child: Text(
                      'kodetr',
                      style: whiteTextStyle.copyWith(
                        fontWeight: FontWeight.w500,
                        color: const Color(0xFF9C9A9A),
                        fontSize: 18,
                      ),
                    ),
                  ),
                ),
                SizedBox(height: 50),
              ],
            ),
          ],
        ),
      ),
    );
  }
}
