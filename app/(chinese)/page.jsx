import HomePage from "../../components/home/HomePage";
import { localeMetadata } from "../../lib/localeMetadata";

export const metadata = {
  ...localeMetadata("/", "zh"),
  verification: { other: { "msvalidate.01": "45CBF9A17D971A0322BBDA0DFDAA450B" } },
};

export default function ChineseHomePage() {
  return <HomePage locale="zh" />;
}
