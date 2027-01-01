import "dotenv/config";
import jwt from "jsonwebtoken";

export const CreateAccessToken = async ({ userId }) => {
  const accessToken = jwt.sign({ userId }, process.env.JWT_ACCESS_TOKEN, {
    expiresIn: "15m",
  });
  return accessToken;
};

export const CreateRefreshToken = ({ userId }) => {
  const refreshToken = jwt.sign({ userId }, process.env.JWT_REFRESH_TOKEN, {
    expiresIn: "7d",
  });
  return refreshToken;
};

export const ReadAccessToken = (accessToken) => {
  return jwt.verify(accessToken, process.env.JWT_ACCESS_TOKEN);
};

export const ReadRefreshToken = (refreshToken) => {
  return jwt.verify(refreshToken, process.env.JWT_REFRESH_TOKEN);
};
