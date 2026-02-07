import 'package:idrid/models/dmeresult.dart';
import 'package:idrid/models/drresult.dart';

class DetectionResult {
  final bool success;
  final DRResult dr;
  final DMEResult dme;
  final String? error;

  DetectionResult({
    required this.success,
    required this.dr,
    required this.dme,
    this.error,
  });

  factory DetectionResult.fromJson(Map<String, dynamic> json) {
    return DetectionResult(
      success: json['success'] ?? false,
      dr: DRResult.fromJson(json['dr']),
      dme: DMEResult.fromJson(json['dme']),
      error: json['error'],
    );
  }
}