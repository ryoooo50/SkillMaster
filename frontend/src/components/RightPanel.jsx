import {
    Box,
    VStack,
    HStack,
    Heading,
    Text,
    Image,
    SimpleGrid,
    Button,
    Select,
    Badge,
    Spinner,
} from '@chakra-ui/react'
import { motion } from 'framer-motion'

const MotionBox = motion(Box)

function ProductCard({ product, isSelected, onSelect }) {
    return (
        <MotionBox
            p={4}
            bg={isSelected ? 'teal.800' : 'gray.800'}
            borderRadius="xl"
            border="2px"
            borderColor={isSelected ? 'teal.400' : 'gray.700'}
            cursor="pointer"
            onClick={() => onSelect(product)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
        >
            <VStack spacing={3}>
                <Box
                    w="full"
                    h="100px"
                    bg="gray.700"
                    borderRadius="lg"
                    overflow="hidden"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                >
                    <Image
                        src={`http://localhost:8000${product.image}`}
                        alt={product.name}
                        objectFit="cover"
                        w="full"
                        h="full"
                        fallback={
                            <Text color="gray.500" fontSize="sm">
                                {product.name}
                            </Text>
                        }
                    />
                </Box>
                <Text color="white" fontWeight="bold" fontSize="lg">
                    {product.name}
                </Text>
                <Text color="gray.400" fontSize="xs" textAlign="center">
                    {product.description}
                </Text>
            </VStack>
        </MotionBox>
    )
}

function ProcessStep({ process, index, isActive, isCompleted, onSelect }) {
    return (
        <HStack
            p={3}
            bg={isActive ? 'blue.800' : 'gray.800'}
            borderRadius="lg"
            border="1px"
            borderColor={isActive ? 'blue.400' : 'gray.700'}
            cursor="pointer"
            onClick={() => onSelect(process)}
            _hover={{ borderColor: 'blue.500' }}
            transition="all 0.2s"
        >
            <Box
                w={8}
                h={8}
                borderRadius="full"
                bg={isCompleted ? 'green.500' : isActive ? 'blue.500' : 'gray.600'}
                display="flex"
                alignItems="center"
                justifyContent="center"
                fontWeight="bold"
                fontSize="sm"
            >
                {isCompleted ? '✓' : index + 1}
            </Box>
            <VStack align="start" spacing={0} flex={1}>
                <Text color="white" fontWeight="medium" fontSize="sm">
                    {process.name}
                </Text>
                <Text color="gray.400" fontSize="xs">
                    {process.description}
                </Text>
            </VStack>
        </HStack>
    )
}

function RightPanel({
    products,
    selectedProduct,
    onSelectProduct,
    selectedProcess,
    onSelectProcess,
    skillLevel,
    onSkillLevelChange,
    onAnalyze,
    loading,
}) {
    const processes = selectedProduct?.processes || []

    return (
        <Box h="full" overflowY="auto" p={4} bg="gray.850">
            <VStack spacing={6} align="stretch">
                {/* タイトル */}
                <Heading size="md" color="white">
                    作業選択
                </Heading>

                {/* 製品選択 */}
                <Box>
                    <Text color="gray.400" fontSize="sm" mb={3}>
                        製品を選択
                    </Text>
                    <SimpleGrid columns={3} spacing={3}>
                        {products.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                isSelected={selectedProduct?.id === product.id}
                                onSelect={onSelectProduct}
                            />
                        ))}
                    </SimpleGrid>
                </Box>

                {/* 選択された製品の画像 */}
                {selectedProduct && (
                    <MotionBox
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        p={4}
                        bg="gray.800"
                        borderRadius="xl"
                        border="1px"
                        borderColor="gray.700"
                    >
                        <Text color="gray.400" fontSize="sm" mb={3}>
                            選択中の製品
                        </Text>
                        <Box
                            w="full"
                            h="200px"
                            bg="gray.700"
                            borderRadius="lg"
                            overflow="hidden"
                            mb={3}
                        >
                            <Image
                                src={`http://localhost:8000${selectedProduct.image}`}
                                alt={selectedProduct.name}
                                objectFit="contain"
                                w="full"
                                h="full"
                            />
                        </Box>
                        <HStack justify="space-between">
                            <Heading size="md" color="white">
                                {selectedProduct.name}
                            </Heading>
                            <Badge colorScheme="teal" px={2} py={1}>
                                {processes.length} 工程
                            </Badge>
                        </HStack>
                    </MotionBox>
                )}

                {/* 工程選択 */}
                {selectedProduct && (
                    <Box>
                        <Text color="gray.400" fontSize="sm" mb={3}>
                            工程を選択
                        </Text>
                        <VStack spacing={2} align="stretch">
                            {processes.map((process, index) => (
                                <ProcessStep
                                    key={process.id}
                                    process={process}
                                    index={index}
                                    isActive={selectedProcess?.id === process.id}
                                    isCompleted={false}
                                    onSelect={onSelectProcess}
                                />
                            ))}
                        </VStack>
                    </Box>
                )}

                {/* スキルレベル選択 */}
                <Box>
                    <Text color="gray.400" fontSize="sm" mb={2}>
                        スキルレベル
                    </Text>
                    <Select
                        value={skillLevel}
                        onChange={(e) => onSkillLevelChange(e.target.value)}
                        bg="gray.700"
                        border="none"
                    >
                        <option value="beginner">初心者</option>
                        <option value="intermediate">中級者</option>
                        <option value="advanced">上級者</option>
                    </Select>
                </Box>

                {/* 分析開始ボタン */}
                <Button
                    colorScheme="teal"
                    size="lg"
                    onClick={onAnalyze}
                    isLoading={loading}
                    loadingText="分析中..."
                    isDisabled={!selectedProduct || !selectedProcess}
                    h="60px"
                    fontSize="lg"
                    _disabled={{
                        bg: 'gray.700',
                        cursor: 'not-allowed',
                    }}
                >
                    {loading ? <Spinner /> : '分析開始'}
                </Button>

                {!selectedProduct && (
                    <Text color="gray.500" fontSize="sm" textAlign="center">
                        製品を選択してください
                    </Text>
                )}
                {selectedProduct && !selectedProcess && (
                    <Text color="gray.500" fontSize="sm" textAlign="center">
                        工程を選択してください
                    </Text>
                )}
            </VStack>
        </Box>
    )
}

export default RightPanel
