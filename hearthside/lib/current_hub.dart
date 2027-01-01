/*
This file will probably not be used, however it
has functional code to access current wifi SSID.
*/

import 'package:network_info_plus/network_info_plus.dart';
import 'package:permission_handler/permission_handler.dart';
import 'dart:io' show Platform;
import 'package:crypto/crypto.dart';
import 'dart:convert';

Future<String?> getWifiSSID() async {
  // use getCurrentWifiID in most cases. For privacy, don't store or send this value anywhere.
  final NetworkInfo networkInfo = NetworkInfo();
  String? ssid;
  if (Platform.isAndroid || Platform.isIOS) {
    var status = await Permission.locationWhenInUse.request();
    if (status.isGranted) {
      status = await Permission.locationAlways.request(); // not tested
      ssid = await networkInfo.getWifiName();
    } else {
      ssid = null;
    }
  } else {
    ssid = await networkInfo.getWifiName();
  }

  if (ssid != null) {
    ssid = ssid.replaceAll('"', '');
  }
  return ssid;
}

Future<String?> getCurrentWifiID() async {
  // Gets an 8 diget hash that identifies the current wifi network.
  // Hash is used instead of SSID so that SSID doesn't have to be stored or sent anywhere.
  String? ssid = await getWifiSSID();
  if (ssid == null) {
    return null;
  }
  var bytes = utf8.encode(ssid);

  var digest = sha256.convert(bytes);
  String id = digest.toString().substring(0, 8);
  return id;
}
