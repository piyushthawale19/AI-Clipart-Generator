import * as FileSystem from "expo-file-system";
import * as MediaLibrary from "expo-media-library";
import * as Sharing from "expo-sharing";

export const downloadImage = async (remoteUrl: string): Promise<void> => {
  const permission = await MediaLibrary.requestPermissionsAsync();
  if (!permission.granted) {
    throw new Error("Media library permission is required to save images.");
  }

  const fileUri = `${FileSystem.cacheDirectory}clipify-${Date.now()}.png`;
  const downloaded = await FileSystem.downloadAsync(remoteUrl, fileUri);
  await MediaLibrary.createAssetAsync(downloaded.uri);
};

export const shareImage = async (remoteUrl: string): Promise<void> => {
  const fileUri = `${FileSystem.cacheDirectory}clipify-share-${Date.now()}.png`;
  const downloaded = await FileSystem.downloadAsync(remoteUrl, fileUri);

  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(downloaded.uri);
    return;
  }

  throw new Error("Native sharing is not available on this device.");
};
