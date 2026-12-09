import ChristmasPage from "../../../components/christmas/ChristmasPage";
import { christmasCopy } from "../../../components/christmas/christmasCopy";
import { localeMetadata } from "../../../lib/localeMetadata";

export const metadata = localeMetadata("/christmas/", "zh", {
  title: christmasCopy.zh.meta.title,
  description: christmasCopy.zh.meta.description,
  image: christmasCopy.zh.meta.ogImage,
});

export default function ChineseChristmasRoute() {
  return <ChristmasPage locale="zh" />;
}
