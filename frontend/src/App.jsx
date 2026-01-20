import { useState, useEffect } from 'react'
import {
    Box,
    Container,
    Heading,
    Text,
    VStack,
    HStack,
    Grid,
    GridItem,
    useToast,
    IconButton,
} from '@chakra-ui/react'
import { motion } from 'framer-motion'
import axios from 'axios'
import LeftPanel from './components/LeftPanel'
import RightPanel from './components/RightPanel'

const MotionBox = motion(Box)

function App() {
    const [products, setProducts] = useState([])
    const [selectedProduct, setSelectedProduct] = useState(null)
    const [selectedProcess, setSelectedProcess] = useState(null)
    const [skillLevel, setSkillLevel] = useState('beginner')
    const [analysisData, setAnalysisData] = useState(null)
    const [loading, setLoading] = useState(false)
    const [isRealtime, setIsRealtime] = useState(false)
    const toast = useToast()

    // 製品リストを取得
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get('/api/products')
                setProducts(response.data.products)
            } catch (error) {
                console.error('Error fetching products:', error)
                toast({
                    title: 'エラー',
                    description: '製品リストの取得に失敗しました',
                    status: 'error',
                    duration: 3000,
                })
            }
        }
        fetchProducts()
    }, [])

    // 製品選択時に工程をリセット
    const handleSelectProduct = (product) => {
        setSelectedProduct(product)
        setSelectedProcess(null)
        setAnalysisData(null)
    }

    // 分析実行
    const handleAnalyze = async () => {
        if (!selectedProduct || !selectedProcess) return

        setLoading(true)
        setIsRealtime(true)

        try {
            const response = await axios.get('/api/analyze', {
                params: {
                    skill_level: skillLevel,
                    product_id: selectedProduct.id,
                    process_id: selectedProcess.id,
                },
            })
            setAnalysisData(response.data)
        } catch (error) {
            console.error('Error analyzing:', error)
            toast({
                title: 'エラー',
                description: '分析に失敗しました',
                status: 'error',
                duration: 3000,
            })
        }

        setLoading(false)
        // 3秒後にリアルタイム表示を解除
        setTimeout(() => setIsRealtime(false), 3000)
    }

    return (
        <Box minH="100vh" bg="gray.900">
            {/* ヘッダー */}
            <Box
                bg="gray.800"
                borderBottom="1px"
                borderColor="gray.700"
                py={3}
                px={6}
            >
                <HStack justify="space-between" align="center">
                    <HStack spacing={3}>
                        <Box
                            w={2}
                            h={8}
                            bgGradient="linear(to-b, teal.400, blue.500)"
                            borderRadius="full"
                        />
                        <Heading
                            size="md"
                            bgGradient="linear(to-r, teal.300, blue.400)"
                            bgClip="text"
                        >
                            SkillMaster
                        </Heading>
                        <Text color="gray.500" fontSize="sm">
                            技能伝承支援システム
                        </Text>
                    </HStack>
                    {selectedProduct && selectedProcess && (
                        <HStack spacing={2}>
                            <Text color="gray.400" fontSize="sm">
                                {selectedProduct.name}
                            </Text>
                            <Text color="gray.600">›</Text>
                            <Text color="teal.300" fontSize="sm">
                                {selectedProcess.name}
                            </Text>
                        </HStack>
                    )}
                </HStack>
            </Box>

            {/* メインコンテンツ - 2パネルレイアウト */}
            <Grid
                templateColumns={{ base: '1fr', md: '1fr 1fr' }}
                h="calc(100vh - 60px)"
            >
                {/* 左パネル - フィードバック */}
                <GridItem
                    bg="gray.900"
                    borderRight="1px"
                    borderColor="gray.700"
                    overflow="hidden"
                >
                    <MotionBox
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3 }}
                        h="full"
                    >
                        <LeftPanel data={analysisData} isRealtime={isRealtime} />
                    </MotionBox>
                </GridItem>

                {/* 右パネル - 製品・工程選択 */}
                <GridItem bg="gray.850" overflow="hidden">
                    <MotionBox
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3 }}
                        h="full"
                    >
                        <RightPanel
                            products={products}
                            selectedProduct={selectedProduct}
                            onSelectProduct={handleSelectProduct}
                            selectedProcess={selectedProcess}
                            onSelectProcess={setSelectedProcess}
                            skillLevel={skillLevel}
                            onSkillLevelChange={setSkillLevel}
                            onAnalyze={handleAnalyze}
                            loading={loading}
                        />
                    </MotionBox>
                </GridItem>
            </Grid>
        </Box>
    )
}

export default App
