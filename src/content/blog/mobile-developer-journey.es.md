---
translationKey: "mobile-developer-journey"
title: "Trabajar como desarrollador móvil en robótica, en remoto"
description: "Cómo es construir interfaces en React Native para robots que nunca ves en persona."
lang: es
draft: false
tags: [Mobile Development]
published: 2025-03-20
---

Hace cuatro años construía landing pages en un piso pequeño. Ahora escribo código React Native que mueve robots. Trabajo en remoto desde Argentina para una empresa en Alemania, y la mayoría de las máquinas que controlo nunca han estado en la misma habitación que yo.

Suena más cool de lo que es. Gran parte del trabajo son husos horarios y cortes de red.

## De frontend a robots

Empecé como todo el mundo: webs, CSS, un botón que no queda alineado. Luego una empresa me dio la oportunidad de trabajar en interfaces móviles para hardware de robótica.

El código cambió menos de lo que esperaba:

```jsx title="before-after-comparison.jsx"
// What I used to write (simplified)
const LandingPage = () => (
  <div className="hero">
    <h1>Welcome to Our Website</h1>
    <Button onClick={showPricing}>View Plans</Button>
  </div>
);

// What I write now
const RobotController = () => {
  const [robotStatus, setRobotStatus] = useState("idle");

  const initiateMovement = async () => {
    try {
      setRobotStatus("moving");
      await roboticsAPI.sendCommand({
        movement: "forward",
        velocity: 0.5,
        collisionDetection: true,
      });
    } catch (error) {
      console.error("Movement failed:", error);
      setRobotStatus("error");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusIndicator current={robotStatus} />
      <TouchableOpacity
        style={styles.controlButton}
        onPress={initiateMovement}
        disabled={robotStatus === "moving"}
      >
        <Text>Activate</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};
```

La diferencia es lo que hace un bug. Un layout roto es feo. Un comando roto hace que una máquina haga lo incorrecto.

## Trabajar en remoto con hardware físico

Desarrollo interfaces para máquinas que rara vez veo. Pruebo contra un simulador, miro los vídeos que mandan los ingenieros in situ y leo telemetría. Ese es el trabajo.

Lo difícil no es técnico. Es la comunicación. Cuando tu código toca hardware, "el botón no funciona" no basta. Tienes que decir si el comando nunca salió de la app, si el WebSocket se reconectó o si el robot lo recibió y lo ignoró.

Mi standup suena distinto al de un frontend normal. "He arreglado la latencia del feed de cámara" y "necesito revisar el monitoreo de batería en dispositivos Android antiguos" son frases normales ahora.

No puedo compartir detalles por acuerdos de confidencialidad. Nunca he conocido a nuestros robots en persona. Las herramientas que construimos para colaborar en remoto son la única razón por la que la distancia funciona.

## El horario

Mi día empieza a la 1:30 y termina a las 11:30, hora de Argentina, para solaparme con Alemania.

De 1:30 a 3:30 pillo el final de su jornada. Ahí pasan los standups y las decisiones. De 3:30 a 7:00 tengo tiempo tranquilo para trabajar de verdad. De 7:00 a 11:30 pruebo, escribo docs y respondo mensajes asíncronos.

Es brutal. También es la razón por la que aprendí algo. Estoy despierto cuando los ingenieros senior toman decisiones, así que escucho el razonamiento en vez de leer un resumen al día siguiente.

## El setup

Un portátil, un monitor externo y un montón de dispositivos Android de prueba. El simulador va en la segunda pantalla.

El problema de iOS es real: no tengo dispositivos. Pruebo Android directamente y para iOS uso un simulador remoto y un hueco de pruebas compartido con el equipo.

```jsx title="platform-testing.jsx"
// How I handle the iOS testing challenge without devices
const PlatformSpecificTesting = () => {
  // For Android, I test directly on devices
  if (Platform.OS === "android") {
    return <LiveDeviceTesting />;
  }

  // For iOS, I rely on these alternatives
  return (
    <>
      <RemoteSimulatorTesting onLogCapture={saveTestResults} simulatorType="iPhone 14 Pro" />
      <TeamSharedTestingSlot requestAccess={needsIOSVerification} timeSlot="16:00-17:00 CET" />
    </>
  );
};
```

El problema mayor es la red. Si mi commit puede hacer que un robot se mueva, mi internet no puede caerse. Una conexión de respaldo no es opcional, y desplegar algo crítico desde una cafetería tampoco es una opción.

## El stack

React Native para la interfaz, módulos nativos de Kotlin escritos por los desarrolladores senior para la parte de hardware. Yo trabajo en la parte que el operador ve y toca.

```jsx title="robot-controller.jsx"
// React Native component for a robotics control interface
const RobotController = () => {
  const [motorSpeed, setMotorSpeed] = useState(0);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    // Bridge to native module (written by our senior devs)
    RobotBridge.connectToDevice()
      .then(() => setIsConnected(true))
      .catch((err) => console.error("Connection failed:", err));

    return () => {
      RobotBridge.disconnectFromDevice();
    };
  }, []);

  const handleSpeedChange = (speed) => {
    setMotorSpeed(speed);
    RobotBridge.setMotorSpeed(speed);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusIndicator connected={isConnected} />
      <Text style={styles.speedLabel}>Motor Speed: {motorSpeed}%</Text>
      <Slider
        value={motorSpeed}
        onValueChange={handleSpeedChange}
        minimumValue={0}
        maximumValue={100}
        step={1}
      />
      <TouchableOpacity style={styles.emergencyButton} onPress={() => RobotBridge.emergencyStop()}>
        <Text style={styles.buttonText}>EMERGENCY STOP</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};
```

Tres cosas fueron difíciles de aprender.

Latencia. Un retraso de 100 ms no importa en una app social. Aquí sí.

Estado. Seguir el estado del robot, el de la conexión y el de la app a la vez me hizo aprender Redux como es debido, con ayuda del equipo.

Depurar entre capas. Cuando el problema cruza la frontera entre JS y nativo, los logs son lo único que tienes.

## Qué cambia cuando la UI controla una máquina

Mi primera interfaz de robótica era mala. La diseñé como una app normal, con animaciones y transiciones. Un desarrollador senior me paró: "Esto no es Instagram. Cada botón necesita un propósito claro y un resultado predecible. El operador está mirando el robot, no tu animación."

Ese es todo el brief de diseño. El operador reparte la atención entre la máquina y la pantalla, así que la pantalla tiene que entenderse de un vistazo. Estado visible en un segundo. Acciones destructivas difíciles de activar por accidente. Feedback claro cuando se envía un comando y cuando se recibe.

```jsx title="motor-control-button.jsx"
// Example of how we handle critical actions with confirmation
const MotorControlButton = ({ action, power }) => {
  const [isPending, setIsPending] = useState(false);

  const handlePress = () => {
    // For high-power actions, we require confirmation
    if (power > 0.7) {
      setIsPending(true);
    } else {
      executeCommand(action, power);
    }
  };

  return (
    <>
      <TouchableOpacity
        style={[styles.actionButton, power > 0.7 && styles.highPowerAction]}
        onPress={handlePress}
      >
        <Text>{action}</Text>
        {power > 0.5 && <PowerIndicator level={power} />}
      </TouchableOpacity>

      {isPending && (
        <ConfirmationModal
          message={`Confirm ${action} at ${power * 100}% power?`}
          onConfirm={() => {
            executeCommand(action, power);
            setIsPending(false);
          }}
          onCancel={() => setIsPending(false)}
        />
      )}
    </>
  );
};
```

La seguridad gana a la comodidad. Algunas acciones son deliberadamente más lentas de ejecutar porque un toque equivocado tiene consecuencias físicas.

## Probar sin el robot

No puedo acercarme a probarlo. Así que las pruebas van por etapas.

El simulador cubre las respuestas básicas. Luego un ingeniero in situ ejecuta mi build mientras yo miro por vídeo. Después comparamos el log de comandos de la app con el log de acciones del robot, timestamp a timestamp.

```jsx title="command-tracker.jsx"
// Our command tracking system
const trackCommand = (commandType, parameters) => {
  // Log locally
  console.log(`Command issued: ${commandType}`, parameters);

  // Send to analytics
  analytics.logEvent("robot_command", {
    command: commandType,
    params: parameters,
    timestamp: Date.now(),
    appVersion: DeviceInfo.getVersion(),
    connectionQuality: netInfo.details.strength || "unknown",
  });

  // If this is a critical command, notify the testing team
  if (CRITICAL_COMMANDS.includes(commandType)) {
    notifyTestingTeam({
      command: commandType,
      timestamp: new Date().toISOString(),
    });
  }
};
```

La telemetría es cómo sé qué está haciendo la app cuando no puedo verla. Cuando la batería baja del 20% o aparece un estado de error, recibo un aviso.

```jsx title="robot-telemetry-hook.jsx"
// Telemetry hook that helps bridge the physical distance
const useRobotTelemetry = (robotId) => {
  const [telemetry, setTelemetry] = useState({});

  useEffect(() => {
    const subscription = telemetryService.subscribe(robotId, (data) => {
      setTelemetry(data);

      // Log important state changes for async team review
      if (data.batteryLevel < 20 || data.errorState) {
        logger.warn("Critical robot state detected", data);
      }
    });

    return () => subscription.unsubscribe();
  }, [robotId]);

  return telemetry;
};
```

## La parte remota

Nunca he conocido a mi equipo en persona. Hemos depurado juntos una conexión de robot durante dos horas, y eso hizo más por la relación que meses de charla trivial.

El horario es la parte de la que avisaría a la gente. Empezar a la 1:30 me destrozó el sueño hasta que puse reglas: cortinas opacas, un horario de sueño fijo y un ordenador aparte para proyectos personales, para que el trabajo termine cuando cierro sesión.

Aprender sin un mentor en la sala es más lento. Mantengo una base de conocimiento con todo lo que aprendo, hago preguntas básicas en los 1:1 y pido vídeo del funcionamiento normal y de los estados de fallo. Funciona, pero es un sustituto.

## ¿Lo recomendaría?

No para un junior. El trabajo remoto con hardware significa perderte lo que solo pasa al estar al lado de la máquina: los sonidos que hace, cómo se mueve, las pequeñas correcciones que un desarrollador senior hace sin pensar. Tuve que esforzarme el doble para entender cosas que en persona habrían sido obvias.

Si aceptas un puesto remoto con hardware, invierte de más en comunicación y documentación. Haz mejores preguntas. "¿El robot funciona?" no te da nada. "Cuando pulsas adelante, ¿se mueve al instante o hay un retraso?" te da un informe de bug.

Y tómate tu tiempo. En este trabajo, entregar una funcionalidad probada un día tarde es mejor que entregar código que mueve una máquina en la dirección equivocada.
