import { reatomComponent } from "@reatom/react";
import { homeRoute } from "@/pages/home/home.route";
import { Button } from "@/shared/ui/button";
import { m } from "@/shared/lib/paraglide/messages";
import { NativeSelect, NativeSelectOption } from "@/shared/ui/native-select";
import { localeAtom } from "@/shared/locale";

export const Header = reatomComponent(() => {
  return (
    <header className="border-b bg-background">
      <div className="mx-auto max-w-5xl px-4">
        <div className="flex h-14 items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={homeRoute.go}>
              {m["header.home"]()}
            </Button>
          </div>

          <NativeSelect
            value={localeAtom()}
            onChange={(value) => localeAtom.set(value)}
            className="h-8 rounded border px-2 text-sm"
          >
            <NativeSelectOption value="en">
              {m.language_en()}
            </NativeSelectOption>
            <NativeSelectOption value="ru">
              {m.language_ru()}
            </NativeSelectOption>
          </NativeSelect>
        </div>
      </div>
    </header>
  );
});
