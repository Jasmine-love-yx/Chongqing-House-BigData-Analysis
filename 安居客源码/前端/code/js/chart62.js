document.addEventListener('DOMContentLoaded', async function () {
    let data = await request('totalPriceRangeStatsDF');
   data.sort((a, b) => {
    // 将价格范围字符串转换为数值，以便按数值大小排序
    const getPrice = (str) => {
        const match = str.match(/(\d+)-?(\d*)/);
        const lower = parseInt(match[1], 10);
        const upper = match[2] ? parseInt(match[2], 10) : Number.MAX_SAFE_INTEGER;
        return (lower + upper) / 2; // 取平均值作为排序依据
    };

    const priceA = getPrice(a.total_price_range);
    const priceB = getPrice(b.total_price_range);

    return priceA - priceB;
});

    const chart5Container = document.getElementById('pie2');
    const chart5 = echarts.init(chart5Container);


    const option = {
        backgroundColor: "",
        title: {
            text: '房源总价区间统计',
            textStyle: {
                fontSize: 14,
                color: "#d6d6d6"
            },
        },
        tooltip: {
            trigger: "axis",
            axisPointer: {
                type: "shadow",
                label: {
                    show: true,
                },
            },
        },
        grid: {
          top: "8%",
          left: "1%",
          right: "1%",
          bottom: "8%",
          containLabel: true,
        },
        xAxis: [
          {
            type: "category",
            boundaryGap: false,
            axisLine: {
              //坐标轴轴线相关设置。数学上的x轴
              show: true,
              lineStyle: {
                color: "#233e64",
              },
            },
            axisLabel: {
              //坐标轴刻度标签的相关设置
              textStyle: {
                color: "#6a9cd5",
                margin: 15,
              },
            },
            axisTick: { show: false },
            data: data.map(item => item.total_price_range),
          },
        ],
        yAxis: [
          {
            type: "value",
            splitNumber: 7,
            splitLine: {
              show: true,
              lineStyle: {
                color: "#233e64",
              },
            },
            axisLine: { show: false },
            axisLabel: {
              margin: 20,
              textStyle: {
                color: "#6a9cd5",
              },
            },
            axisTick: { show: false },
          },
        ],
        series: [
          {
            // name: "",
            type: "line",
            smooth: true, //是否平滑曲线显示
            			// symbol:'circle',  // 默认是空心圆（中间是白色的），改成实心圆
            symbolSize: 0,
      
            lineStyle: {
              normal: {
                color: "#3deaff", // 线条颜色
              },
            },
            areaStyle: {
              normal: {
                color: new echarts.graphic.LinearGradient(
                  0,
                  0,
                  0,
                  1,
                  [
                    { offset: 0, color: "rgba(61,234,255, 0.9)" },
                    { offset: 0.7, color: "rgba(61,234,255, 0)" },
                  ],
                  false
                ),
      
                shadowColor: "rgba(53,142,215, 0.9)",
                shadowBlur: 20,
              },
            },
            data: data.map(item => item.count),
          },
        ],
      };

    chart5.setOption(option);

    window.addEventListener('resize', function () {
        chart5.resize();
    });
});
