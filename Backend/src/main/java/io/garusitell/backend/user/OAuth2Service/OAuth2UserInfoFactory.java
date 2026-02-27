package io.garusitell.backend.user.OAuth2Service;

import java.util.Map;
import org.springframework.security.oauth2.core.OAuth2AuthenticationException;

public class OAuth2UserInfoFactory {
  public static OAuth2UserInfo getOAuth2UserInfo(String registrationId, Map<String, Object> attributes) {
    if(registrationId.equalsIgnoreCase("google")) {
      return new GoogleUserInfo(attributes);
    }else if(registrationId.equalsIgnoreCase("naver")){
      return new NaverUserInfo(attributes);
    }else if(registrationId.equalsIgnoreCase("kakao")){
      return new KakaoUserInfo(attributes);
    }else{
      throw new OAuth2AuthenticationException("해당 소셜 로그인은 아직 지원하지 않습니다 : " + registrationId);
    }
  }

}
