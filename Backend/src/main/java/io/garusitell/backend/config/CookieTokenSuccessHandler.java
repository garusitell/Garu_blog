package io.garusitell.backend.config;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.time.temporal.ChronoUnit;
import java.util.Map;
import org.springframework.http.converter.HttpMessageConverter;
import org.springframework.http.server.ServletServerHttpResponse;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.OAuth2AccessToken;
import org.springframework.security.oauth2.core.OAuth2RefreshToken;
import org.springframework.security.oauth2.core.endpoint.OAuth2AccessTokenResponse;
import org.springframework.security.oauth2.core.http.converter.OAuth2AccessTokenResponseHttpMessageConverter;
import org.springframework.security.oauth2.server.authorization.authentication.OAuth2AccessTokenAuthenticationToken;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;


public class CookieTokenSuccessHandler implements AuthenticationSuccessHandler {
  private final HttpMessageConverter<OAuth2AccessTokenResponse> accessTokenResponseConverter = new OAuth2AccessTokenResponseHttpMessageConverter();

  @Override
  public void onAuthenticationSuccess(HttpServletRequest request, HttpServletResponse response,
      Authentication authentication) throws IOException, ServletException {

    OAuth2AccessTokenAuthenticationToken accessTokenAuthentication =  (OAuth2AccessTokenAuthenticationToken) authentication;

    OAuth2AccessToken accessToken = accessTokenAuthentication.getAccessToken();
    OAuth2RefreshToken refreshToken = accessTokenAuthentication.getRefreshToken();
    Map<String , Object> additionalParameters = accessTokenAuthentication.getAdditionalParameters();

    addCookie(response , "access_token" , accessToken.getTokenValue(),(int) ChronoUnit.SECONDS.between(accessToken.getIssuedAt(),accessToken.getExpiresAt()));

    if(refreshToken != null){
      addCookie(response,"refresh_token",refreshToken.getTokenValue(),(int) ChronoUnit.SECONDS.between(refreshToken.getIssuedAt(),refreshToken.getExpiresAt()));
    }

    OAuth2AccessTokenResponse.Builder builder = OAuth2AccessTokenResponse.withToken(
            accessToken.getTokenValue())
        .tokenType(accessToken.getTokenType())
        .scopes(accessToken.getScopes());

    if(accessToken.getIssuedAt() != null && accessToken.getExpiresAt() != null) {
      builder.expiresIn(
          ChronoUnit.SECONDS.between(accessToken.getIssuedAt(), accessToken.getExpiresAt()));
    }
    if(refreshToken != null){
      builder.refreshToken(refreshToken.getTokenValue());
    }
    if(!additionalParameters.isEmpty()){
      builder.additionalParameters(additionalParameters);
    }

    OAuth2AccessTokenResponse accessTokenResponse = builder.build();


    this.accessTokenResponseConverter.write(accessTokenResponse, null , new ServletServerHttpResponse(response));
  }

  private void addCookie(HttpServletResponse response , String name, String value , int maxAge) {
    Cookie cookie = new Cookie(name, value);
    cookie.setHttpOnly(false);
    cookie.setSecure(true);
    cookie.setPath("/");
    cookie.setMaxAge(maxAge);
    cookie.setAttribute("SameSite", "Lax");
    response.addCookie(cookie);
  }
}
