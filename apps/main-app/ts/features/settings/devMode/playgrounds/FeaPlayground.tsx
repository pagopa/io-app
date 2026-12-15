import {
  ContentWrapper,
  IoButton,
  ListItemHeader,
  ListItemSwitch,
  useIOColors,
  useIOToast,
  VSpacer
} from "@io-app/design-system";
import * as Clipboard from "expo-clipboard";
import { getDocumentAsync } from "expo-document-picker";
import { File } from "expo-file-system";
import { useCallback, useState } from "react";
import {
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";

import type { FeaPackage } from "../../../fea/feaPackage";

import { useHeaderSecondLevel } from "../../../../hooks/useHeaderSecondLevel";
import { useFeaSigning } from "../../../fea/useFeaSigning";

const BODY_PREVIEW_MAX_CHARS = 1000;

type FeaResult = {
  isTextBody: boolean;
  package: FeaPackage;
};

type SelectedFile = { uri: string };

class FileNotReadableError extends Error {}

const styles = StyleSheet.create({
  textInput: {
    borderRadius: 8,
    borderWidth: 1,
    height: 120,
    padding: 12,
    textAlignVertical: "top"
  },
  mono: { fontFamily: "Courier", fontSize: 12 }
});

const toBase64 = (bytes: Uint8Array) => Buffer.from(bytes).toString("base64");

const serializeBody = ({ isTextBody, package: { body } }: FeaResult) =>
  isTextBody ? Buffer.from(body).toString("utf8") : toBase64(body);

const BYTES_PREVIEW_MAX = 200;

const serializeBytes = (body: Uint8Array) => {
  const shown = Array.from(body.subarray(0, BYTES_PREVIEW_MAX)).join(", ");
  const suffix = body.length > BYTES_PREVIEW_MAX ? ", …" : "";
  return `Uint8Array(${body.length}) [${shown}${suffix}]`;
};

const truncate = (value: string, total: number) =>
  value.length > BODY_PREVIEW_MAX_CHARS
    ? `${value.slice(0, BODY_PREVIEW_MAX_CHARS)}… (${total} bytes total)`
    : value;

const serializeHeaders = (headers: Record<string, string>) =>
  Object.entries(headers)
    .map(([name, value]) => `${name}: ${value}`)
    .join("\n");

const serializeResult = (result: FeaResult) =>
  `${serializeHeaders(result.package.headers)}\n\n${serializeBody(result)}`;

/**
 * Developer screen that signs an arbitrary (opaque) content with the LolliPoP
 * key and shows the package the FEA backend will receive. Nothing is persisted,
 * logged or sent over the network.
 */
export const FeaPlayground = () => {
  const toast = useIOToast();
  const colors = useIOColors();
  const { signBody } = useFeaSigning();

  const [text, setText] = useState("");
  const [file, setFile] = useState<SelectedFile>();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>();
  const [result, setResult] = useState<FeaResult>();
  const [isRaw, setIsRaw] = useState(false);

  useHeaderSecondLevel({ title: "FEA" });

  const hasInput = file !== undefined || text.length > 0;

  const pickFile = useCallback(async () => {
    try {
      const picked = await getDocumentAsync({
        copyToCacheDirectory: true,
        multiple: false
      });
      if (!picked.canceled && picked.assets.length > 0) {
        setFile({ uri: picked.assets[0].uri });
        setResult(undefined);
        setError(undefined);
      }
    } catch {
      setError("Unable to select the file");
    }
  }, []);

  const readInput = useCallback(async () => {
    if (file) {
      try {
        const body = await new File(file.uri).bytes();
        return { body, isTextBody: false };
      } catch {
        throw new FileNotReadableError();
      }
    }
    return {
      body: Uint8Array.from(Buffer.from(text, "utf8")),
      isTextBody: true
    };
  }, [file, text]);

  const onContinue = useCallback(async () => {
    setError(undefined);
    setResult(undefined);
    setIsLoading(true);
    try {
      const { body, isTextBody } = await readInput();
      const outcome = await signBody(body);
      switch (outcome.kind) {
        case "cancelled":
          setError("Unlock cancelled");
          return;
        case "key-unavailable":
          setError("LolliPoP key not available");
          return;
        case "signed":
          setResult({ isTextBody, package: outcome.package });
          return;
      }
    } catch (e) {
      // Crypto errors may carry details: only our own validation error is distinguished
      setError(
        e instanceof FileNotReadableError
          ? "The selected file is not readable"
          : "Signature failed: key not available or signing error"
      );
    } finally {
      setIsLoading(false);
    }
  }, [readInput, signBody]);

  const onCopy = useCallback(async () => {
    if (result) {
      await Clipboard.setStringAsync(serializeResult(result));
      toast.success("Copied");
    }
  }, [result, toast]);

  const onShare = useCallback(async () => {
    if (result) {
      await Share.share({ message: serializeResult(result) });
    }
  }, [result]);

  const onClear = useCallback(() => {
    setText("");
    setFile(undefined);
    setResult(undefined);
    setError(undefined);
    setIsRaw(false);
  }, []);

  const bodyPreview = result
    ? truncate(serializeBody(result), result.package.body.length)
    : "";
  const bytesPreview = result ? serializeBytes(result.package.body) : "";

  return (
    <ScrollView>
      <ContentWrapper>
        <TextInput
          accessibilityLabel={"Content to sign"}
          editable={file === undefined}
          multiline
          onChangeText={value => {
            setText(value);
            setResult(undefined);
            setError(undefined);
          }}
          placeholder={"Paste text, JSON or encrypted data"}
          style={[styles.textInput, { borderColor: colors.stroke.default }]}
          value={text}
        />
        <VSpacer size={8} />
        <IoButton
          label={file ? "File selected" : "Select file"}
          onPress={() => void pickFile()}
          variant="outline"
        />
        {file && (
          <>
            <VSpacer size={8} />
            <IoButton
              label={"Remove file"}
              onPress={() => {
                setFile(undefined);
                setResult(undefined);
                setError(undefined);
              }}
              variant="link"
            />
          </>
        )}
        <VSpacer size={16} />
        <IoButton
          disabled={!hasInput || isLoading}
          label={"Continue"}
          loading={isLoading}
          onPress={() => void onContinue()}
          variant="solid"
        />
        <VSpacer size={8} />
        <IoButton
          disabled={(!hasInput && !result && !error) || isLoading}
          label={"Clear"}
          onPress={onClear}
          variant="outline"
        />
        {error && (
          <>
            <VSpacer size={16} />
            <Text accessibilityRole="alert">{error}</Text>
          </>
        )}
        {result && (
          <View>
            <ListItemHeader label={"Headers"} />
            <Text selectable style={styles.mono}>
              {serializeHeaders(result.package.headers)}
            </Text>
            <ListItemHeader label={"Body"} />
            <Text selectable style={styles.mono}>
              {isRaw ? bytesPreview : bodyPreview}
            </Text>
            <ListItemSwitch
              label={isRaw ? "Raw (Uint8Array)" : "Human readable"}
              onSwitchValueChange={setIsRaw}
              value={isRaw}
            />
            <VSpacer size={16} />
            <IoButton
              label={"Copy"}
              onPress={() => void onCopy()}
              variant="outline"
            />
            <VSpacer size={8} />
            <IoButton
              label={"Share"}
              onPress={() => void onShare()}
              variant="outline"
            />
            <VSpacer size={16} />
          </View>
        )}
      </ContentWrapper>
    </ScrollView>
  );
};
