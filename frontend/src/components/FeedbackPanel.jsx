import {
    Box,
    Heading,
    Text,
    VStack,
    HStack,
    Badge,
    List,
    ListItem,
    ListIcon,
    Divider,
    Alert,
    AlertIcon,
    AlertDescription,
} from '@chakra-ui/react'
import { motion } from 'framer-motion'

const MotionBox = motion(Box)

function FeedbackPanel({ feedback }) {
    const getGradeColor = (grade) => {
        const colors = {
            S: 'yellow',
            A: 'green',
            B: 'blue',
            C: 'orange',
            D: 'red',
        }
        return colors[grade] || 'gray'
    }

    return (
        <Box
            p={6}
            bg="gray.800"
            borderRadius="xl"
            border="1px"
            borderColor="gray.700"
            boxShadow="xl"
        >
            <VStack align="stretch" spacing={6}>
                {/* Header with Grade */}
                <HStack justify="space-between" align="center">
                    <Heading size="md" color="white">
                        フィードバック
                    </Heading>
                    <Badge
                        fontSize="xl"
                        px={4}
                        py={2}
                        borderRadius="lg"
                        colorScheme={getGradeColor(feedback.grade)}
                    >
                        ランク {feedback.grade}
                    </Badge>
                </HStack>

                {/* Overall Comment */}
                <MotionBox
                    p={4}
                    bg="gray.700"
                    borderRadius="lg"
                    borderLeft="4px"
                    borderColor={`${getGradeColor(feedback.grade)}.400`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <Text fontSize="lg" color="white" fontWeight="medium">
                        {feedback.overall_comment}
                    </Text>
                </MotionBox>

                {/* Warnings */}
                {feedback.warnings.length > 0 && (
                    <VStack align="stretch" spacing={2}>
                        {feedback.warnings.map((warning, index) => (
                            <MotionBox
                                key={index}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 + index * 0.1 }}
                            >
                                <Alert status="warning" bg="orange.900" borderRadius="lg">
                                    <AlertIcon />
                                    <AlertDescription color="orange.100">{warning}</AlertDescription>
                                </Alert>
                            </MotionBox>
                        ))}
                    </VStack>
                )}

                <Divider borderColor="gray.600" />

                {/* Advice List */}
                <VStack align="stretch" spacing={3}>
                    <Heading size="sm" color="gray.300">
                        改善アドバイス
                    </Heading>
                    <List spacing={3}>
                        {feedback.advices.map((advice, index) => (
                            <MotionBox
                                key={index}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.4 + index * 0.1 }}
                            >
                                <ListItem
                                    p={3}
                                    bg="gray.700"
                                    borderRadius="md"
                                    color="gray.200"
                                    fontSize="sm"
                                >
                                    {advice}
                                </ListItem>
                            </MotionBox>
                        ))}
                    </List>
                </VStack>

                {/* Detailed Scores */}
                <Divider borderColor="gray.600" />

                <HStack justify="space-around" py={2}>
                    {Object.entries(feedback.detailed_scores).map(([key, data]) => (
                        <VStack key={key} spacing={1}>
                            <Text color="gray.400" fontSize="xs">
                                {data.label}
                            </Text>
                            <HStack>
                                <Text color="white" fontWeight="bold" fontSize="lg">
                                    {data.score}
                                </Text>
                                <Badge
                                    colorScheme={data.amplitude_diff < -10 ? 'red' : data.amplitude_diff > 10 ? 'orange' : 'green'}
                                    fontSize="xs"
                                >
                                    {data.amplitude_diff > 0 ? '+' : ''}{data.amplitude_diff}%
                                </Badge>
                            </HStack>
                        </VStack>
                    ))}
                </HStack>
            </VStack>
        </Box>
    )
}

export default FeedbackPanel
