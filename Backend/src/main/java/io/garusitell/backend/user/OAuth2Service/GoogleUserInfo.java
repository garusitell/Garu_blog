package io.garusitell.backend.user.OAuth2Service;

import com.nimbusds.openid.connect.sdk.claims.UserInfo;
import java.util.Map;

public record GoogleUserInfo(Map<String, Object> attributes) implements OAuth2UserInfo {


  @Override
  public String SocialId() {
    return (String) attributes.get("sub");
  }

  @Override
  public String registrationId() {
    return "google";
  }

  @Override
  public String name() {
    return (String) attributes.get("name");
  }

  @Override
  public String email() {
    return (String) attributes.get("email");
  }

  @Override
  public String profilePicture() {
    return (String)attributes.get("picture");
  }
}
