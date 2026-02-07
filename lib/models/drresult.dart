import 'package:flutter/material.dart';

class DRResult {
  final String name;
  final double confidence;
  final Color color;
  final String recommendation;

  DRResult({
    required this.name,
    required this.confidence,
    required this.color,
    required this.recommendation,
  });

  factory DRResult.fromJson(Map<String, dynamic> json) {
    return DRResult(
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

  String get severityLevel {
    switch (name) {
      case 'No DR':
        return 'Low Risk';
      case 'Mild':
        return 'Moderate Risk';
      case 'Moderate':
        return 'High Risk';
      case 'Severe':
        return 'Very High Risk';
      case 'Proliferative DR':
        return 'Critical Risk';
      default:
        return 'Unknown';
    }
  }

  IconData get icon {
    switch (name) {
      case 'No DR':
        return Icons.check_circle;
      case 'Mild':
      case 'Moderate':
        return Icons.warning;
      case 'Severe':
      case 'Proliferative DR':
        return Icons.error;
      default:
        return Icons.help;
    }
  }
}