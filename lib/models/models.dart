class Models {
  final String id;
  final String name;
  final String url;

  Models({required this.id, required this.name, required this.url});

  factory Models.fromJson(Map<String, dynamic> json) {
    return Models(
      id: json['id'].toString(),
      name: json['name'],
      url: json['url'],
    );
  }

  Map<String, dynamic> toJson() => {'id': id, 'name': name, 'url': url};

  @override
  String toString() => name; 
}
