import { Text, View } from "react-native";

import { IoMarkdownProps } from "..";

const IoMarkdown = (props: IoMarkdownProps) => (
  <View>
    <Text>{props.content}</Text>
  </View>
);
export default IoMarkdown;
