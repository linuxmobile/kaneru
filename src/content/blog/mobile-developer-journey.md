---
translationKey: "mobile-developer-journey"
lang: en
title: "Working as a mobile developer in robotics, remotely"
description: "What it's like to build React Native interfaces for robots you never see in person."
draft: false
tags: [Mobile Development]
published: 2025-03-20
---

Four years ago I was building landing pages in a small apartment. Now I write React Native code that moves robots. I work remotely from Argentina for a company in Germany, and most of the machines I control have never been in the same room as me.

That sounds cooler than it is. A lot of the job is time zones and network drops.

## From frontend to robots

I started like everyone else: websites, CSS, a button that doesn't line up. Then a company gave me a chance to work on mobile interfaces for robotics hardware.

The code changed less than I expected:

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

The difference is what a bug does. A broken layout is ugly. A broken command makes a machine do the wrong thing.

## Working remotely on physical hardware

I develop interfaces for machines I rarely see. I test against a simulator, watch video feeds from the engineers on site, and read telemetry. That's the job.

The hard part isn't technical. It's communication. When your code touches hardware, "the button doesn't work" isn't enough. You have to say whether the command never left the app, whether the WebSocket reconnected, or whether the robot received it and ignored it.

My standup sounds different from a normal frontend standup. "I fixed the latency on the camera feed" and "I need to check battery monitoring on older Android devices" are normal sentences now.

I can't share specifics because of confidentiality agreements. I've never met our robots in person. The tools we built for remote collaboration are the only reason the distance works.

## The schedule

My day starts at 1:30 AM and ends at 11:30 AM Argentina time, so I overlap with Germany.

From 1:30 to 3:30 I catch the end of their workday. Standups and decisions happen there. From 3:30 to 7:00 I have quiet time for actual work. From 7:00 to 11:30 I test, write docs, and answer async messages.

It's brutal. It's also the reason I learned anything. I'm awake when the senior engineers are making decisions, so I hear the reasoning instead of reading a summary the next day.

## The setup

A laptop, an external monitor, and a pile of Android test devices. The simulator goes on the second screen.

The iOS problem is real: no devices. I test Android directly and for iOS I use a remote simulator and a shared testing slot with the team.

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

The bigger problem is the network. If my commit can make a robot move, my internet can't drop. A backup connection isn't optional, and deploying anything critical from a café isn't an option either.

## The stack

React Native for the interface, Kotlin native modules written by the senior developers for the hardware side. I work on the part the operator sees and touches.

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

Three things were hard to learn.

Latency. A 100ms delay doesn't matter in a social app. Here it does.

State. Tracking the robot's state, the connection's state and the app's state at once made me learn Redux properly, with help from the team.

Debugging across layers. When the problem crosses the JS-native boundary, logs are the only thing you have.

## What changes when the UI controls a machine

My first robotics interface was bad. I designed it like a normal app, with animations and transitions. A senior developer stopped me: "This isn't Instagram. Every button needs a clear purpose and a predictable outcome. The operator is looking at the robot, not your animation."

That's the whole design brief. The operator is splitting attention between the machine and the screen, so the screen has to be glanceable. Status visible in a second. Destructive actions hard to trigger by accident. Clear feedback when a command is sent and when it's received.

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

Safety beats convenience. Some actions are deliberately slower to perform because a mistaken tap has physical consequences.

## Testing without the robot

I can't walk over and try it. So testing happens in stages.

The simulator covers the basic responses. Then an on-site engineer runs my build while I watch on video. Then we compare the app's command log against the robot's action log, timestamp by timestamp.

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

Telemetry is how I know what the app is doing when I can't see it. When battery drops below 20% or an error state appears, I get a warning.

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

## The remote part

I've never met my team in person. We've debugged a robot connection together for two hours, and that did more for the relationship than months of small talk would have.

The schedule is the part I'd warn people about. Starting at 1:30 AM wrecked my sleep until I set rules: blackout curtains, a fixed sleep schedule, and a separate computer for personal projects so work ends when I log off.

Learning without a mentor in the room is slower. I keep a knowledge base of everything I learn, ask basic questions in 1:1s, and ask for video of normal operation and failure states. It works, but it's a substitute.

## Would I recommend it?

Not for a junior. Remote work on hardware means you miss the stuff that only happens by standing next to the machine: the sounds it makes, the way it moves, the small corrections a senior developer makes without thinking. I had to work twice as hard to understand things that would have been obvious in person.

If you do take a remote hardware role, over-invest in communication and documentation. Ask better questions. "Is the robot working?" gets you nothing. "When you press forward, does it move immediately or is there a delay?" gets you a bug report.

And take the time. In this job, shipping a tested feature a day late is better than shipping code that moves a machine the wrong way.
