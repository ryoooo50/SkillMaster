"""
DTW（動的時間伸縮法）解析モジュール
FastDTWを使用して波形の類似度を計算
"""
import numpy as np
from fastdtw import fastdtw
from scipy.spatial.distance import euclidean
from typing import Dict, List, Tuple


def calculate_dtw_distance(
    seq1: List[float],
    seq2: List[float]
) -> Tuple[float, List[Tuple[int, int]]]:
    """
    2つの時系列データ間のDTW距離を計算
    
    Args:
        seq1: 時系列データ1（Teacher）
        seq2: 時系列データ2（User）
    
    Returns:
        (distance, path) のタプル
    """
    # 1次元データを2次元に変換（fastdtwの要件）
    seq1_2d = np.array(seq1).reshape(-1, 1)
    seq2_2d = np.array(seq2).reshape(-1, 1)
    
    distance, path = fastdtw(seq1_2d, seq2_2d, dist=euclidean)
    
    return distance, path


def normalize_score(distance: float, max_distance: float = 100.0) -> float:
    """
    DTW距離を0-100のスコアに正規化
    距離が小さいほどスコアが高い
    
    Args:
        distance: DTW距離
        max_distance: 正規化の基準となる最大距離
    
    Returns:
        0-100のスコア（100が完璧な一致）
    """
    # シグモイド関数を使用してスムーズなスコア変換
    normalized = 100 * np.exp(-distance / max_distance)
    return max(0, min(100, normalized))


def analyze_waveforms(
    teacher_data: Dict[str, List[float]],
    user_data: Dict[str, List[float]]
) -> Dict:
    """
    TeacherとUserの波形データを総合的に解析
    
    Args:
        teacher_data: 熟練者データ
        user_data: 初心者データ
    
    Returns:
        解析結果の辞書
    """
    # EMGのDTW解析
    emg_distance, emg_path = calculate_dtw_distance(
        teacher_data["emg"],
        user_data["emg"]
    )
    emg_score = normalize_score(emg_distance, max_distance=50)
    
    # GyroのDTW解析
    gyro_distance, gyro_path = calculate_dtw_distance(
        teacher_data["gyro"],
        user_data["gyro"]
    )
    gyro_score = normalize_score(gyro_distance, max_distance=2000)
    
    # 総合スコア（EMGとGyroの加重平均）
    overall_score = 0.6 * emg_score + 0.4 * gyro_score
    
    # 追加の統計情報
    teacher_emg_max = max(teacher_data["emg"])
    user_emg_max = max(user_data["emg"])
    emg_amplitude_diff = (user_emg_max - teacher_emg_max) / teacher_emg_max * 100
    
    teacher_gyro_max = max(abs(g) for g in teacher_data["gyro"])
    user_gyro_max = max(abs(g) for g in user_data["gyro"])
    gyro_amplitude_diff = (user_gyro_max - teacher_gyro_max) / teacher_gyro_max * 100
    
    return {
        "overall_score": round(overall_score, 1),
        "emg_score": round(emg_score, 1),
        "gyro_score": round(gyro_score, 1),
        "emg_distance": round(emg_distance, 2),
        "gyro_distance": round(gyro_distance, 2),
        "emg_amplitude_diff": round(emg_amplitude_diff, 1),
        "gyro_amplitude_diff": round(gyro_amplitude_diff, 1)
    }
