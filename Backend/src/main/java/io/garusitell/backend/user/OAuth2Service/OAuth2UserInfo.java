package io.garusitell.backend.user.OAuth2Service;

import java.util.Map;

public interface OAuth2UserInfo {
  Map<String , Object> attributes();
  String SocialId();
  String registrationId();
  String name();
  String email();
  String profilePicture();
}
