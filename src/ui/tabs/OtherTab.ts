import { ObsidianLayout, add, toast, CENTER } from "frida-java-menu";
import { I18n } from "../../i18n/I18n";
import { JavaUtils } from "../../utils/JavaUtils";
import { Constants } from "../../data/Constants";

// Derleme hatası vermemesi için IL2CPP'yi tanımlıyoruz
declare const Il2Cpp: any;

export class OtherTab {
    static draw(layout: ObsidianLayout) {
        const other = layout.textView("Diger Ayarlar");
        other.gravity = CENTER;
        add(other);

        // Dil Seçeneği (Aynen kalıyor)
        add(
            layout.radioGroup("Dil Secenegi", I18n.getLocalisedLanguages(), (index: number) => {
                const selectedLocale = I18n.supportedLocales[index];
                I18n.changeLocale(selectedLocale);
                toast(`Dil degistirildi: ${I18n.getLocalisedLanguages()[index]}`, 0);
            })
        );

        add(layout.textView("--- Troll ve Ban Islemleri ---"));

        // HERKESI BANLA (KENDISI HARIC)
        add(
            layout.button("Herkesi Banla (Kendin Haric)", () => {
                try {
                    const PlayerControl = Il2Cpp.domain.assembly("Assembly-CSharp").image.class("PlayerControl");
                    
                    // Oyundaki tüm oyuncuların listesini al
                    const allPlayers = PlayerControl.method("get_AllPlayerControls").invoke();
                    const localPlayer = PlayerControl.method("get_LocalPlayer").invoke();
                    
                    // Liste boyutunu al
                    const count = allPlayers.method("get_Count").invoke();
                    
                    let banCount = 0;
                    // Tüm oyuncuları döngüye sok
                    for (let i = 0; i < count; i++) {
                        const player = allPlayers.method("get_Item").invoke(i);
                        // Eğer oyuncu sen değilsen (seni banlama)
                        if (!player.equals(localPlayer)) {
                            // Oyundan at / Banla komutunu tetikle
                            const client = Il2Cpp.domain.assembly("Assembly-CSharp").image.class("AmongUsClient").method("get_Instance").invoke();
                            client.method("KickPlayer").invoke(player, 0); // 0 = Ban
                            banCount++;
                        }
                    }
                    
                    if (banCount > 0) {
                        toast(`${banCount} oyuncu banlandi!`, 0);
                    } else {
                        toast("Banlanacak baska oyuncu yok.", 0);
                    }
                } catch (e) {
                    toast("Hata: Banlama islemi basarisiz (Host olman gerekebilir)", 0);
                }
            })
        );

        add(layout.textView("--- Baglantilar ---"));
        add(layout.button("GitHub Sayfasi", () => JavaUtils.openURL(Constants.GITHUB_URL)));
        add(layout.button("Discord Sunucusu", () => JavaUtils.openURL(Constants.DISCORD_URL)));
        add(layout.button("Guncelleme Notlari", () => JavaUtils.openURL(Constants.GITHUB_CHANGELOG_URL)));
    }
}
