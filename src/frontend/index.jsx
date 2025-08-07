import React, { useState } from 'react';
import ForgeReconciler, { Text, Button, Box, Stack, Heading, Inline, xcss } from '@forge/react';
import { requestJira } from '@forge/bridge';

const App = () => {
  const [selectedEmotion, setSelectedEmotion] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const emotions = [
    { id: 'excited', emoji: '😄', label: 'Excited' },
    { id: 'supported', emoji: '🤗', label: 'Supported' },
    { id: 'happy', emoji: '😊', label: 'Happy' },
    { id: 'neutral', emoji: '😐', label: 'Neutral' },
    { id: 'frustrated', emoji: '😤', label: 'Frustrated' },
    { id: 'overwhelmed', emoji: '🤯', label: 'Overwhelmed' }
  ];

  const handleEmotionSelect = (emotionId) => {
    setSelectedEmotion(emotionId);
  };

  const handleConfirm = async () => {
    if (!selectedEmotion) return;
    
    try {
      // Call the emotion tracker web endpoint
      const emotionData = {
        emotion: selectedEmotion,
        timestamp: new Date().toISOString()
      };

      // For now, just log to console as a placeholder for the actual API call
      // In a real deployment, you would make an HTTP request to your web endpoint
      console.log('Submitting emotion data:', emotionData);
      
      // Simulate API call success
      setIsSubmitted(true);
      
      // Reset after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        setSelectedEmotion(null);
      }, 3000);
    } catch (error) {
      console.error('Error submitting emotion:', error);
    }
  };

  if (isSubmitted) {
    return (
      <Box padding="space.200">
        <Stack space="space.200" alignInline="center">
          <Text size="large">✅ Thank you for sharing!</Text>
          <Text>Your emotion has been recorded.</Text>
        </Stack>
      </Box>
    );
  }

  return (
    <Box padding="space.800" backgroundColor="color.background.neutral.subtle">
      <Box 
        padding="space.600"
        backgroundColor="elevation.surface"
        borderRadius="border.radius.200"
        borderWidth="border.width"
        borderColor="color.border"
        shadow="elevation.shadow.raised"
      >
        <Stack space="space.600" alignInline="center">
          {/* Header Section */}
          <Stack space="space.200" alignInline="center">
            <Heading size="xlarge">📅 Daily Emotion Check-in</Heading>
            <Text color="color.text.subtlest">How are you feeling today?</Text>
          </Stack>
          
          {/* Emotion Grid */}
          <Stack space="space.400">
            {/* First Row */}
            <Inline space="space.400" alignInline="center">
              {emotions.slice(0, 3).map((emotion) => (
                <Box key={emotion.id}>
                  <Button
                    appearance={selectedEmotion === emotion.id ? "primary" : "default"}
                    onClick={() => handleEmotionSelect(emotion.id)}
                  >
                    <Stack space="space.100" alignInline="center">
                      <Text size="xxlarge">{emotion.emoji}</Text>
                      <Text size="small" weight="medium">{emotion.label}</Text>
                    </Stack>
                  </Button>
                </Box>
              ))}
            </Inline>
            
            {/* Second Row */}
            <Inline space="space.400" alignInline="center">
              {emotions.slice(3, 6).map((emotion) => (
                <Box key={emotion.id}>
                  <Button
                    appearance={selectedEmotion === emotion.id ? "primary" : "default"}
                    onClick={() => handleEmotionSelect(emotion.id)}
                  >
                    <Stack space="space.100" alignInline="center">
                      <Text size="xxlarge">{emotion.emoji}</Text>
                      <Text size="small" weight="medium">{emotion.label}</Text>
                    </Stack>
                  </Button>
                </Box>
              ))}
            </Inline>
          </Stack>
          
          {/* Confirm Button */}
          <Box paddingBlock="space.400">
            <Button
              appearance="primary"
              onClick={handleConfirm}
              isDisabled={!selectedEmotion}
            >
              Confirm
            </Button>
          </Box>
        </Stack>
      </Box>
    </Box>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
