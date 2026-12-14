import time
import botmine

HOST = "migajerismosupremoioio.mcsh.gg"
PORT = 25565
NICK = "paraquenoseapague"
VERSION = "26.1.2"

def crear_bot():
    bot = botmine.Bot(HOST, PORT, nickname=NICK, version=VERSION)
    bot.reconnect(True)  # reconexión automática

    bot.on("join", lambda player: print("[NPC] join:", player))
    bot.on("leave", lambda player: print("[NPC] leave:", player))
    bot.on("kicked", lambda reason: print("[NPC] Kick:", reason))
    bot.on("death", lambda message: print("[NPC] Murió:", message))
    bot.on("respawn", lambda: print("[NPC] Respawn"))
    return bot

while True:
    try:
        bot = crear_bot()
        print("[NPC] Conectado, arrancando rutina anti-AFK")

        while True:
            bot.jump()
            print("[NPC] Salto anti-inactividad")
            bot.wait(45)  # espera 45 segundos

    except Exception as e:
        print(f"[NPC] Error: {e}. Reintentando en 25 segundos...")
        time.sleep(25)
