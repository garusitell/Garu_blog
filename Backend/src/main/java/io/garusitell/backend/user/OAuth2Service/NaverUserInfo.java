package io.garusitell.backend.user.OAuth2Service;

import java.util.Map;

public record NaverUserInfo(Map<String, Object> attributes) implements OAuth2UserInfo {

  @SuppressWarnings("unchecked")
  private Map<String , Object> getResponse(){
    return (Map<String,Object > )attributes.get("response");
  }


  @Override
  public String SocialId() {
    return (String)getResponse().get("id");
  }

  @Override
  public String registrationId() {
    return "naver";
  }

  @Override
  public String name() {
    return (String)getResponse().get("name");
  }

  @Override
  public String email() {
    return (String)getResponse().get("email");
  }

  @Override
  public String profilePicture() {
    return (String)getResponse().get("picture");
  }
}
