import 'package:flutter/material.dart';
import 'package:idrid/utils/theme.dart';

class MyVerticalList extends StatelessWidget {
  const MyVerticalList({
    super.key,
    required this.courseImage,
    required this.courseTitle,
    required this.subTitle,
    required this.onPress,
  });

  final String courseImage, subTitle, courseTitle;
  final VoidCallback onPress;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 8),
      child: GestureDetector(
        onTap: onPress,
        child: SizedBox(
          height: 134,
          child: Stack(
            alignment: Alignment.bottomLeft,
            children: [
              Container(
                height: 92,
                width:
                    MediaQuery.of(context).size.width -
                    MediaQuery.of(context).size.width * 0.13,
                decoration: BoxDecoration(
                  borderRadius: BorderRadius.circular(20),
                  color: const Color(0xFF1976D2),
                  boxShadow: [
                    BoxShadow(
                      color: Colors.black.withOpacity(0.25),
                      spreadRadius: 0,
                      blurRadius: 13,
                      offset: const Offset(0, 4),
                    ),
                  ],
                ),
              ),
              Padding(
                padding: const EdgeInsets.only(left: 26, bottom: 19),
                child: Row(
                  children: [
                    Container(
                      height: 115,
                      width: 100,
                      decoration: BoxDecoration(
                        image: DecorationImage(image: AssetImage(courseImage)),
                      ),
                    ),
                    Padding(
                      padding: const EdgeInsets.only(left: 10),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        mainAxisAlignment: MainAxisAlignment.end,
                        children: [
                          Text(
                            courseTitle,
                            style: whiteTextStyle.copyWith(
                              fontWeight: FontWeight.w600,
                              color: Colors.white,
                              fontSize: 18,
                            ),
                          ),
                          Text(
                            subTitle,
                            style: whiteTextStyle.copyWith(
                              fontWeight: FontWeight.w400,
                              color: const Color.fromARGB(255, 255, 255, 255),
                              fontSize: 12,
                            ),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
