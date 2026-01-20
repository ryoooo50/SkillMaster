"""
モックデータ生成モジュール
熟練者(Teacher)と初心者(User)の時系列データを生成
"""
import numpy as np
from typing import Tuple, List, Dict


def generate_teacher_data(
    duration: float = 5.0,
    sample_rate: int = 100
) -> Dict[str, List[float]]:
    """
    熟練者の理想的な動作データを生成
    
    Args:
        duration: データの長さ（秒）
        sample_rate: サンプリングレート（Hz）
    
    Returns:
        timestamp, emg, gyro のデータ辞書
    """
    n_samples = int(duration * sample_rate)
    timestamps = np.linspace(0, duration, n_samples).tolist()
    
    t = np.linspace(0, duration, n_samples)
    
    # EMG: 周期的な筋活動パターン（ネジ締め動作をシミュレート）
    emg_base = 0.5 + 0.3 * np.sin(2 * np.pi * 1.5 * t)  # 1.5Hz の周期運動
    emg_burst = 0.2 * np.exp(-((t % 0.67) - 0.33) ** 2 / 0.02)  # 周期的なバースト
    emg = (emg_base + emg_burst).tolist()
    
    # Gyro: 手首の回転パターン
    gyro_base = 50 * np.sin(2 * np.pi * 1.5 * t)  # 回転速度 (deg/s)
    gyro = gyro_base.tolist()
    
    return {
        "timestamp": timestamps,
        "emg": emg,
        "gyro": gyro
    }


def generate_user_data(
    teacher_data: Dict[str, List[float]],
    time_shift: float = 0.1,
    noise_level: float = 0.15,
    amplitude_factor: float = 0.8
) -> Dict[str, List[float]]:
    """
    初心者のデータを生成（熟練者データに対してズレ・ノイズ・振幅差を付加）
    
    Args:
        teacher_data: 熟練者のデータ
        time_shift: 時間のズレ（秒）
        noise_level: ノイズレベル（0-1）
        amplitude_factor: 振幅係数（1.0=同じ、<1.0=弱い）
    
    Returns:
        timestamp, emg, gyro のデータ辞書
    """
    timestamps = teacher_data["timestamp"]
    teacher_emg = np.array(teacher_data["emg"])
    teacher_gyro = np.array(teacher_data["gyro"])
    
    n_samples = len(timestamps)
    sample_rate = n_samples / (timestamps[-1] - timestamps[0])
    shift_samples = int(time_shift * sample_rate)
    
    # 時間シフトを適用
    user_emg = np.roll(teacher_emg, shift_samples)
    user_gyro = np.roll(teacher_gyro, shift_samples)
    
    # 振幅の調整（初心者は力が弱い傾向）
    user_emg = user_emg * amplitude_factor
    user_gyro = user_gyro * amplitude_factor
    
    # ノイズを追加
    emg_noise = np.random.normal(0, noise_level * 0.2, n_samples)
    gyro_noise = np.random.normal(0, noise_level * 10, n_samples)
    
    user_emg = (user_emg + emg_noise).tolist()
    user_gyro = (user_gyro + gyro_noise).tolist()
    
    return {
        "timestamp": timestamps,
        "emg": user_emg,
        "gyro": user_gyro
    }


def get_mock_data(
    skill_level: str = "beginner"
) -> Tuple[Dict[str, List[float]], Dict[str, List[float]]]:
    """
    スキルレベルに応じたモックデータペアを生成
    
    Args:
        skill_level: "beginner", "intermediate", "advanced"
    
    Returns:
        (teacher_data, user_data) のタプル
    """
    teacher_data = generate_teacher_data()
    
    # スキルレベルに応じてパラメータを調整
    params = {
        "beginner": {"time_shift": 0.15, "noise_level": 0.25, "amplitude_factor": 0.7},
        "intermediate": {"time_shift": 0.08, "noise_level": 0.12, "amplitude_factor": 0.85},
        "advanced": {"time_shift": 0.03, "noise_level": 0.05, "amplitude_factor": 0.95}
    }
    
    level_params = params.get(skill_level, params["beginner"])
    user_data = generate_user_data(teacher_data, **level_params)
    
    return teacher_data, user_data
