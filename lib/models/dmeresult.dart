import 'package:flutter/material.dart';

class DMEResult {
  final String name;
  final double confidence;
  final Color color;
  final String recommendation;

  DMEResult({
    required this.name,
    required this.confidence,
    required this.color,
    required this.recommendation,
  });

  factory DMEResult.fromJson(Map<String, dynamic> json) {
    return DMEResult(
      name: json['name'] ?? 'Unknown',
      confidence: (json['confidence'] as num).toDouble(),
      color: _parseColor(json['color'] ?? '#6b7280'),
      recommendation: json['recommendation'] ?? '',
    );
  }

  static Color _parseColor(String hexColor) {
    hexColor = hexColor.replaceAll('#', '');
    if (hexColor.length == 6) {
      hexColor = 'FF$hexColor';
    }
    return Color(int.parse(hexColor, radix: 16));
  }

  String get riskLevel {
    switch (name) {
      case 'No DME':
        return 'No Risk';
      case 'Low Risk':
        return 'Low Risk';
      case 'High Risk':
        return 'High Risk';
      default:
        return 'Unknown';
    }
  }

  IconData get icon {
    switch (name) {
      case 'No DME':
        return Icons.check_circle;
      case 'Low Risk':
        return Icons.warning;
      case 'High Risk':
        return Icons.error;
      default:
        return Icons.help;
    }
  }
}