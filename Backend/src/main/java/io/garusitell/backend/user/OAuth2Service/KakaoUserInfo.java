package io.garusitell.backend.user.OAuth2Service;

import java.util.Map;

public record KakaoUserInfo(Map<String,Object> attributes) implements OAuth2UserInfo{

  @SuppressWarnings("unchecked")
  private Map<String, Object> getKakaoAccount() {
    return (Map<String,Object>)attributes.get("kakao_account");
  }

  @SuppressWarnings("unchecked")
  private Map<String,Object> getProfile(){
    return (Map<String,Object>) getKakaoAccount().get("profile");
  }

  @Override
  public String SocialId() {
    return String.valueOf(attributes.get("id"));
  }

  @Override
  public String registrationId() {
    return "kakao";
  }

  @Override
  public String name() {
    return (String)getKakaoAccount().get("name");
  }

  @Override
  public String email() {
    return (String) getProfile().get("email");
  }

  @Override
  public String profilePicture() {
    return "";
  }
}
