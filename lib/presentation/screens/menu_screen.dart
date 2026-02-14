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
                  courseImage: 'assets/about.png',
                  courseTitle: 'Tentang',
                  subTitle: 'Penjelasan Tentang aplikasi',
                  onPress: () {
                    showAboutDialog();
                  },
                ),
                SizedBox(height: 20),
                GestureDetector(
                  onTap: () {
                    _launchURLKodetr();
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

  void showAboutDialog() {
    showDialog(
      context: context,
      builder: (BuildContext context) {
        return Dialog(
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(20),
          ),
          elevation: 0,
          backgroundColor: Colors.transparent,
          child: Container(
            padding: EdgeInsets.all(20),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(20),
              boxShadow: [
                BoxShadow(
                  color: Colors.black26,
                  blurRadius: 10,
                  offset: Offset(0, 5),
                ),
              ],
            ),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // Header dengan icon dan judul
                Row(
                  children: [
                    Container(
                      padding: EdgeInsets.all(10),
                      decoration: BoxDecoration(
                        color: Colors.blue.shade50,
                        borderRadius: BorderRadius.circular(15),
                      ),
                      child: Icon(
                        Icons.info_outline,
                        color: Colors.blue,
                        size: 30,
                      ),
                    ),
                    SizedBox(width: 15),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            'Tentang',
                            style: TextStyle(
                              fontSize: 20,
                              fontWeight: FontWeight.bold,
                              color: Colors.black87,
                            ),
                          ),
                          Text(
                            'Deteksi Diabetic Retinopathy ',
                            style: TextStyle(
                              fontSize: 14,
                              color: Colors.grey.shade600,
                            ),
                          ),
                        ],
                      ),
                    ),
                    IconButton(
                      onPressed: () => Navigator.pop(context),
                      icon: Icon(Icons.close, color: Colors.grey),
                    ),
                  ],
                ),

                Divider(height: 30, thickness: 1),

                Expanded(
                  child: SingleChildScrollView(
                    scrollDirection: Axis.vertical,
                    child: Column(
                      mainAxisSize: MainAxisSize.min, 
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        SizedBox(height: 8),
                  
                        Text(
                          'Aplikasi Deteksi Diabetic Retinopathy ini dikembangkan sebagai bagian dari kegiatan penelitian yang bertujuan untuk mendukung deteksi dini komplikasi diabetes mellitus pada retina mata. Sistem ini memanfaatkan teknologi kecerdasan buatan (Artificial Intelligence) dan deep learning berbasis citra retina untuk membantu proses identifikasi tingkat keparahan Diabetic Retinopathy secara otomatis dan objektif.\n\n'
                          'Penelitian ini berfokus pada pengolahan citra fundus retina menggunakan model deep learning terlatih (pretrained models) yang telah disesuaikan (fine-tuning) agar mampu mengenali pola patologis khas Diabetic Retinopathy dengan tingkat akurasi yang tinggi.\n\n'
                          'Penelitian dan pengembangan aplikasi ini didanai melalui skema hibah penelitian yang diselenggarakan oleh Badan Riset dan Inovasi Nasional (BRIN) Republik Indonesia berdasarkan Surat Keputusan Nomor 105/II.7/HK/2025 tentang Penerima Program Riset dan Inovasi untuk Indonesia Maju Kompetisi Gelombang 10.\n\n'
                          'Kami menyampaikan apresiasi dan ucapan terima kasih yang sebesar-besarnya kepada Badan Riset dan Inovasi Nasional (BRIN) atas dukungan pendanaan, serta kepercayaan yang diberikan dalam pelaksanaan penelitian ini. Ucapan terima kasih juga kami sampaikan kepada seluruh tim peneliti, mitra akademik, serta pihak-pihak yang telah berkontribusi dalam pengembangan, pengujian, dan penyempurnaan sistem ini. Dukungan dan kolaborasi yang terjalin menjadi faktor penting dalam mewujudkan inovasi yang diharapkan dapat memberikan manfaat nyata bagi peningkatan kualitas deteksi dini Diabetic Retinopathy di Indonesia.',
                          style: TextStyle(
                            fontSize: 14,
                            color: Colors.grey.shade700,
                            height: 1.5,
                          ),
                          textAlign: TextAlign.justify,
                        ),
                      ],
                    ),
                  ),
                ),

                // SizedBox(height: 20),

                // SizedBox(
                //   width: double.infinity,
                //   child: ElevatedButton(
                //     onPressed: () => Navigator.pop(context),
                //     style: ElevatedButton.styleFrom(
                //       backgroundColor: Colors.blue,
                //       foregroundColor: Colors.white,
                //       padding: EdgeInsets.symmetric(vertical: 15),
                //       shape: RoundedRectangleBorder(
                //         borderRadius: BorderRadius.circular(15),
                //       ),
                //     ),
                //     child: Text(
                //       'Tutup',
                //       style: TextStyle(
                //         fontSize: 16,
                //         fontWeight: FontWeight.w600,
                //       ),
                //     ),
                //   ),
                // ),
              ],
            ),
          ),
        );
      },
    );
  }
}
