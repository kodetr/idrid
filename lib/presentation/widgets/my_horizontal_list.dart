import 'package:flutter/material.dart';
import 'package:idrid/utils/theme.dart';

class MyHorizontalList extends StatelessWidget {
  const MyHorizontalList({
    super.key,
    required this.startColor,
    required this.endColor,
    required this.courseTitle,
    required this.courseSubTitle,
    required this.courseImage,
  });
  final int startColor, endColor;
  final String courseTitle, courseSubTitle,courseImage;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(right: 26),
      child: Container(
        width: 246,
        height: 349,
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(22),
          gradient: LinearGradient(
            begin: Alignment.topLeft,
            end: const Alignment(1, 0.0),
            colors: <Color>[Color(startColor), Color(endColor)],
          ),
        ),
        child: Stack(
          children: [
            Positioned(
              top: 30,
              left: 14,
              child: Text(
                courseTitle,
                style: whiteTextStyle.copyWith(
                  fontWeight: FontWeight.bold,
                  color: Colors.white,
                  fontSize: 25,
                ),
              ),
            ),
            Positioned(
              top: 65,
              left: 14,
              child: Text(
                courseSubTitle,
                style: whiteTextStyle.copyWith(
                  fontWeight: FontWeight.normal,
                  color: Colors.white,
                  fontSize: 20,
                ),
              ),
            ),
            Positioned(
              right: 0,
              bottom: 0,
              child: Image.asset(courseImage, scale: 2),
            ),
          ],
        ),
      ),
    );
  }
}
