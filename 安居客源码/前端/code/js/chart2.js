document.addEventListener('DOMContentLoaded', async function () {
    const data = await request('orientationAnalysisDF')

    const chart2Container = document.getElementById('chart2');
    const chart2 = echarts.init(chart2Container);

   
    const option = {
        backgroundColor: "",
        title: {
            text: '房源朝向统计',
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
            data: data.map(item => item.orientation),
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
            data: data.map(item => item.house_count),
          },
        ],
      };
    chart2.setOption(option);
    window.addEventListener('resize', function () {
        chart2.resize();
    });
});
