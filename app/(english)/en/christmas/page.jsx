import ChristmasPage from "../../../../components/christmas/ChristmasPage";
import { christmasCopy } from "../../../../components/christmas/christmasCopy";
import { localeMetadata } from "../../../../lib/localeMetadata";

export const metadata = localeMetadata("/christmas/", "en", {
  title: christmasCopy.en.meta.title,
  description: christmasCopy.en.meta.description,
  image: christmasCopy.en.meta.ogImage,
});

export default function EnglishChristmasRoute() {
  return <ChristmasPage locale="en" />;
}
