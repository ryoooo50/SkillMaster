import { Box, Text, VStack, CircularProgress, CircularProgressLabel } from '@chakra-ui/react'
import { motion } from 'framer-motion'

const MotionBox = motion(Box)

function ScoreGauge({ score, label, color = 'teal', size = 'md' }) {
    const getGrade = (score) => {
        if (score >= 90) return { grade: 'S', color: 'yellow.400' }
        if (score >= 75) return { grade: 'A', color: 'green.400' }
        if (score >= 60) return { grade: 'B', color: 'blue.400' }
        if (score >= 40) return { grade: 'C', color: 'orange.400' }
        return { grade: 'D', color: 'red.400' }
    }

    const { grade, color: gradeColor } = getGrade(score)
    const circleSize = size === 'lg' ? '180px' : '140px'
    const thickness = size === 'lg' ? '10px' : '8px'

    return (
        <MotionBox
            p={6}
            bg="gray.800"
            borderRadius="xl"
            border="1px"
            borderColor="gray.700"
            boxShadow="xl"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
        >
            <VStack spacing={4}>
                <Text color="gray.300" fontWeight="medium" fontSize={size === 'lg' ? 'lg' : 'md'}>
                    {label}
                </Text>

                <Box position="relative">
                    <CircularProgress
                        value={score}
                        size={circleSize}
                        thickness={thickness}
                        color={`${color}.400`}
                        trackColor="gray.700"
                        capIsRound
                    >
                        <CircularProgressLabel>
                            <VStack spacing={0}>
                                <Text
                                    fontSize={size === 'lg' ? '4xl' : '3xl'}
                                    fontWeight="bold"
                                    color="white"
                                >
                                    {Math.round(score)}
                                </Text>
                                <Text
                                    fontSize={size === 'lg' ? 'xl' : 'lg'}
                                    fontWeight="bold"
                                    color={gradeColor}
                                >
                                    {grade}
                                </Text>
                            </VStack>
                        </CircularProgressLabel>
                    </CircularProgress>
                </Box>

                <Box
                    w="full"
                    h="4px"
                    bg="gray.700"
                    borderRadius="full"
                    overflow="hidden"
                >
                    <MotionBox
                        h="full"
                        bgGradient={`linear(to-r, ${color}.600, ${color}.300)`}
                        initial={{ width: 0 }}
                        animate={{ width: `${score}%` }}
                        transition={{ duration: 1, delay: 0.3 }}
                    />
                </Box>
            </VStack>
        </MotionBox>
    )
}

export default ScoreGauge
