import { GuideIndex } from "../../../../components/content/GuidePages";
import { guideIndexCopy } from "../../../../lib/guides";
import { localeMetadata } from "../../../../lib/localeMetadata";
export const metadata = localeMetadata("/guides/", "en", guideIndexCopy.en);
export default function Page() { return <GuideIndex locale="en" />; }
