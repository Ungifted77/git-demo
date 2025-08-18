import csv

# 生成超长文本（约50,000字符）
long_text = "This is a repeated sentence designed to exceed token limits. " * 1000

# 写入CSV文件
with open("long_document.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.writer(f)
    writer.writerow(["id", "content"])  # 写入表头
    writer.writerow([1, long_text])     # 写入第一行数据
    writer.writerow([2, long_text])     # 写入第二行数据