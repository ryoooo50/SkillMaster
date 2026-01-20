import { Box, Heading, HStack, Badge } from '@chakra-ui/react'
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from 'recharts'

function WaveformChart({ title, teacherData, userData, dataKey, yAxisLabel }) {
    // データを統合してチャート用に変換
    const chartData = teacherData.timestamp.map((t, i) => ({
        time: t.toFixed(2),
        teacher: teacherData[dataKey][i],
        user: userData[dataKey][i],
    }))

    return (
        <Box
            p={6}
            bg="gray.800"
            borderRadius="xl"
            border="1px"
            borderColor="gray.700"
            boxShadow="xl"
        >
            <HStack mb={4} justify="space-between">
                <Heading size="md" color="white">
                    {title}
                </Heading>
                <HStack spacing={2}>
                    <Badge colorScheme="green" px={2} py={1} borderRadius="md">
                        熟練者
                    </Badge>
                    <Badge colorScheme="red" px={2} py={1} borderRadius="md">
                        あなた
                    </Badge>
                </HStack>
            </HStack>

            <Box h="280px">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                        <XAxis
                            dataKey="time"
                            stroke="#888"
                            tick={{ fill: '#888', fontSize: 12 }}
                            label={{ value: '時間 (s)', position: 'insideBottomRight', offset: -5, fill: '#888' }}
                        />
                        <YAxis
                            stroke="#888"
                            tick={{ fill: '#888', fontSize: 12 }}
                            label={{ value: yAxisLabel, angle: -90, position: 'insideLeft', fill: '#888' }}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#1A202C',
                                border: '1px solid #4A5568',
                                borderRadius: '8px',
                            }}
                            labelStyle={{ color: '#A0AEC0' }}
                        />
                        <Legend
                            wrapperStyle={{ paddingTop: '10px' }}
                        />
                        <Line
                            type="monotone"
                            dataKey="teacher"
                            name="熟練者"
                            stroke="#48BB78"
                            strokeWidth={2}
                            dot={false}
                            activeDot={{ r: 4, fill: '#48BB78' }}
                        />
                        <Line
                            type="monotone"
                            dataKey="user"
                            name="あなた"
                            stroke="#FC8181"
                            strokeWidth={2}
                            dot={false}
                            activeDot={{ r: 4, fill: '#FC8181' }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </Box>
        </Box>
    )
}

export default WaveformChart
