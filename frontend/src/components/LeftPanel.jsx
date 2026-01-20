import { Box, VStack, Heading, Text, Badge, HStack, Divider } from '@chakra-ui/react'
import { motion } from 'framer-motion'
import WaveformChart from './WaveformChart'
import ScoreGauge from './ScoreGauge'

const MotionBox = motion(Box)

function LeftPanel({ data, isRealtime = false }) {
    if (!data) {
        return (
            <Box p={6} h="full" display="flex" alignItems="center" justifyContent="center">
                <Text color="gray.500" fontSize="lg">
                    製品と工程を選択して分析を開始してください
                </Text>
            </Box>
        )
    }

    const { analysis, feedback, teacher_data, user_data } = data

    return (
        <Box h="full" overflowY="auto" p={4}>
            <VStack spacing={4} align="stretch">
                {/* リアルタイムインジケーター */}
                {isRealtime && (
                    <HStack justify="center">
                        <Badge colorScheme="green" px={3} py={1} borderRadius="full" fontSize="sm">
                            <HStack spacing={2}>
                                <Box w={2} h={2} bg="green.400" borderRadius="full" className="pulse" />
                                <Text>リアルタイム分析中</Text>
                            </HStack>
                        </Badge>
                    </HStack>
                )}

                {/* メインスコア */}
                <MotionBox
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                >
                    <ScoreGauge
                        score={analysis.overall_score}
                        label="総合スコア"
                        color="teal"
                        size="lg"
                    />
                </MotionBox>

                {/* 警告表示 */}
                {feedback.warnings.length > 0 && (
                    <MotionBox
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <Box
                            p={4}
                            bg="orange.900"
                            borderRadius="lg"
                            borderLeft="4px"
                            borderColor="orange.400"
                        >
                            <VStack align="start" spacing={2}>
                                {feedback.warnings.map((warning, idx) => (
                                    <Text key={idx} color="orange.100" fontWeight="medium">
                                        {warning}
                                    </Text>
                                ))}
                            </VStack>
                        </Box>
                    </MotionBox>
                )}

                {/* サブスコア */}
                <HStack spacing={4}>
                    <Box flex={1}>
                        <ScoreGauge
                            score={analysis.emg_score}
                            label="筋活動"
                            color="green"
                        />
                    </Box>
                    <Box flex={1}>
                        <ScoreGauge
                            score={analysis.gyro_score}
                            label="手首回転"
                            color="blue"
                        />
                    </Box>
                </HStack>

                <Divider borderColor="gray.600" />

                {/* アドバイス */}
                <Box
                    p={4}
                    bg="gray.800"
                    borderRadius="lg"
                    border="1px"
                    borderColor="gray.700"
                >
                    <Heading size="sm" color="gray.300" mb={3}>
                        改善アドバイス
                    </Heading>
                    <VStack align="start" spacing={2}>
                        {feedback.advices.map((advice, idx) => (
                            <Text key={idx} color="gray.200" fontSize="sm">
                                {advice}
                            </Text>
                        ))}
                    </VStack>
                </Box>

                <Divider borderColor="gray.600" />

                {/* 波形グラフ */}
                <WaveformChart
                    title="筋活動量 (EMG)"
                    teacherData={teacher_data}
                    userData={user_data}
                    dataKey="emg"
                    yAxisLabel="EMG (mV)"
                />

                <WaveformChart
                    title="手首の回転 (Gyro)"
                    teacherData={teacher_data}
                    userData={user_data}
                    dataKey="gyro"
                    yAxisLabel="角速度 (°/s)"
                />
            </VStack>
        </Box>
    )
}

export default LeftPanel
