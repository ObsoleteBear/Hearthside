// Functions for interacting with locally stored data
import 'dart:io';
import 'package:path_provider/path_provider.dart';

// String just for now for testing
Future<String> getBlob(String blobID) async {
  // make sure blob dir exists
  final rootDir = await getApplicationDocumentsDirectory();
  final dir = Directory("${rootDir.path}/appdata/blobs");
  dir.create(recursive: true);

  // find blob by ID
  final file = File("${dir.path}/$blobID");
  print(file.path);
  return "";
}
