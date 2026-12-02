import { ObsidianLayout, add, CENTER } from "frida-java-menu";
import { UnityUtils } from "../../utils/UnityUtils";
import { ModuleManager } from "../../core/ModuleManager";
import { ShipModule } from "../../modules/Ship";
import { State } from "../../data/State"; 

export class ShipTab {
    static draw(layout: ObsidianLayout) {
        const ship = layout.textView("Gemi Kontrolleri");
        ship.gravity = CENTER;
        add(ship);

        // Sabotaj olsa bile zorla toplantı çağırır
        add(
            layout.button(
                "Acil Toplantı Çağır (Kural Tanımaz)", 
                UnityUtils.run(() => ModuleManager.get(ShipModule)?.callMeeting())
            )
        );

        add(
            layout.button(
                "Reaktörü Patlat", 
                UnityUtils.run(() => ModuleManager.get(ShipModule)?.sabotageReactor())
            )
        );

        add(
            layout.button(
                "Sabotaj Haritasını Aç", 
                UnityUtils.run(() => ModuleManager.get(ShipModule)?.openSabotageMap())
            )
        );

        add(layout.textView("--- Vent Ayarları ---"));

        add(
            layout.toggle("Ventleri Aç", (state: boolean) => {
                State.unlockVents = state;
            })
        );

        add(
            layout.button(
                "Venttekileri Dışarı At", 
                UnityUtils.run(() => ModuleManager.get(ShipModule)?.kickVents())
            )
        );

        add(
            layout.toggle("Vent İçinde Yürü", (state: boolean) => {
                State.walkInVents = state;
            })
        );
    }
}
