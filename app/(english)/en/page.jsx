import HomePage from "../../../components/home/HomePage";
import { localeMetadata } from "../../../lib/localeMetadata";

export const metadata = localeMetadata("/", "en");

export default function EnglishHomePage() {
  return <HomePage locale="en" />;
}
