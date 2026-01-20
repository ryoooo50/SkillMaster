"""
フィードバック生成モジュール
解析結果に基づいて定性的なアドバイスを生成
"""
from typing import Dict, List


def generate_feedback(analysis_result: Dict) -> Dict:
    """
    解析結果に基づいてフィードバックを生成
    
    Args:
        analysis_result: DTW解析の結果
    
    Returns:
        フィードバック情報の辞書
    """
    overall_score = analysis_result["overall_score"]
    emg_amplitude_diff = analysis_result["emg_amplitude_diff"]
    gyro_amplitude_diff = analysis_result["gyro_amplitude_diff"]
    emg_score = analysis_result["emg_score"]
    gyro_score = analysis_result["gyro_score"]
    
    advices: List[str] = []
    warnings: List[str] = []
    
    # 総合評価
    if overall_score >= 90:
        grade = "S"
        overall_comment = "素晴らしい！熟練者とほぼ同等のパフォーマンスです。"
    elif overall_score >= 75:
        grade = "A"
        overall_comment = "良好です。細かい調整でさらに上達できます。"
    elif overall_score >= 60:
        grade = "B"
        overall_comment = "基本はできています。反復練習で精度を上げましょう。"
    elif overall_score >= 40:
        grade = "C"
        overall_comment = "改善の余地があります。以下のアドバイスを参考にしてください。"
    else:
        grade = "D"
        overall_comment = "基本動作の見直しが必要です。熟練者の動きをよく観察しましょう。"
    
    # 筋活動（EMG）に関するフィードバック
    if emg_amplitude_diff < -20:
        warnings.append("⚠️ 力が弱すぎます")
        advices.append("もう少し力を入れて動作を行ってください。特にネジを締める瞬間の握力が不足しています。")
    elif emg_amplitude_diff > 20:
        warnings.append("⚠️ 力が強すぎます")
        advices.append("力みすぎています。リラックスして無駄な力を抜きましょう。疲労の原因になります。")
    elif emg_score < 60:
        advices.append("筋活動のタイミングにズレがあります。熟練者の動作リズムを意識してみてください。")
    
    # 手首の回転（Gyro）に関するフィードバック
    if gyro_amplitude_diff < -20:
        warnings.append("⚠️ 手首の回転が小さい")
        advices.append("手首をもっと大きく回転させてください。回転角度が不足しています。")
    elif gyro_amplitude_diff > 20:
        warnings.append("⚠️ 手首の回転が大きすぎる")
        advices.append("手首の回転が大きすぎます。コンパクトな動きを心がけてください。")
    elif gyro_score < 60:
        advices.append("動作のタイミングが遅れています。熟練者と同じテンポで動作できるよう練習しましょう。")
    
    # スコアが高い場合のポジティブなフィードバック
    if emg_score >= 80 and not any("EMG" in w or "力" in w for w in warnings):
        advices.append("✓ 筋活動のパターンは熟練者に近いです。この感覚を維持してください。")
    
    if gyro_score >= 80 and not any("手首" in w for w in warnings):
        advices.append("✓ 手首の動きは良好です。スムーズな回転ができています。")
    
    # アドバイスがない場合のデフォルト
    if not advices:
        advices.append("現在の動作を維持しながら、さらなる精度向上を目指しましょう。")
    
    return {
        "grade": grade,
        "overall_comment": overall_comment,
        "warnings": warnings,
        "advices": advices,
        "detailed_scores": {
            "emg": {
                "score": emg_score,
                "amplitude_diff": emg_amplitude_diff,
                "label": "筋活動 (EMG)"
            },
            "gyro": {
                "score": gyro_score,
                "amplitude_diff": gyro_amplitude_diff,
                "label": "手首回転 (Gyro)"
            }
        }
    }
