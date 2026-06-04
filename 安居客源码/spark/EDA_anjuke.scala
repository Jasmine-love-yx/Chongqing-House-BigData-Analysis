import org.apache.hadoop.hbase.HBaseConfiguration
import org.apache.hadoop.hbase.client.Result
import org.apache.hadoop.hbase.io.ImmutableBytesWritable
import org.apache.hadoop.hbase.mapreduce.TableInputFormat
import org.apache.hadoop.hbase.util.Bytes
import org.apache.spark.SparkConf
import org.apache.spark.serializer.KryoSerializer
import org.apache.spark.sql.SparkSession
import org.apache.spark.sql.functions._

object EDA_anjuke {
  def main(args: Array[String]): Unit = {
    val sparkConf = new SparkConf()
      .setMaster("local[*]")
      .setAppName(this.getClass.getSimpleName)
      .set("spark.serializer", classOf[KryoSerializer].getName)
      .set("spark.ui.port", "5056")
      .registerKryoClasses(Array(classOf[ImmutableBytesWritable], classOf[Result]))
    val spark = SparkSession.builder().config(sparkConf).getOrCreate()
    val sc = spark.sparkContext
    sc.setLogLevel("ERROR")

    import spark.implicits._

    val hbaseConfig = HBaseConfiguration.create()
    hbaseConfig.set("hbase.zookeeper.quorum", "master")
    hbaseConfig.set("hbase.zookeeper.property.clientPort", "2181")
    hbaseConfig.set(TableInputFormat.INPUT_TABLE, "anjuke_tbs")

    val dataRDD = sc.newAPIHadoopRDD(
      hbaseConfig,
      classOf[TableInputFormat],
      classOf[ImmutableBytesWritable],
      classOf[Result]
    )

    val dataDF = dataRDD.map({ case (_, result) =>
      val city = Bytes.toString(result.getValue(Bytes.toBytes("property"), Bytes.toBytes("city")))
      val district = Bytes.toString(result.getValue(Bytes.toBytes("property"), Bytes.toBytes("district")))
      val title = Bytes.toString(result.getValue(Bytes.toBytes("property"), Bytes.toBytes("title")))
      val housing_estate = Bytes.toString(result.getValue(Bytes.toBytes("property"), Bytes.toBytes("housing_estate")))
      val area = Bytes.toString(result.getValue(Bytes.toBytes("property"), Bytes.toBytes("area")))
      val areaSize = Bytes.toString(result.getValue(Bytes.toBytes("property"), Bytes.toBytes("area_size"))).toDouble
      val total_price = Bytes.toString(result.getValue(Bytes.toBytes("property"), Bytes.toBytes("total_price"))).toDouble
      val unit_price = Bytes.toString(result.getValue(Bytes.toBytes("property"), Bytes.toBytes("unit_price"))).toDouble
      val house_type = Bytes.toString(result.getValue(Bytes.toBytes("property"), Bytes.toBytes("house_type")))
      val orientation = Bytes.toString(result.getValue(Bytes.toBytes("property"), Bytes.toBytes("orientation")))
      val floor = Bytes.toString(result.getValue(Bytes.toBytes("property"), Bytes.toBytes("floor")))
      val year = Bytes.toString(result.getValue(Bytes.toBytes("property"), Bytes.toBytes("year")))
      val rooms = Bytes.toString(result.getValue(Bytes.toBytes("property"), Bytes.toBytes("rooms"))).toInt
      val living_rooms = Bytes.toString(result.getValue(Bytes.toBytes("property"), Bytes.toBytes("living_rooms")))
      val bathrooms = Bytes.toString(result.getValue(Bytes.toBytes("property"), Bytes.toBytes("bathrooms")))

      (city, district, title, housing_estate, area, areaSize, total_price, unit_price, house_type, orientation, floor, year, rooms, living_rooms, bathrooms)
    }).toDF(
      "city", "district", "title", "housing_estate", "area", "area_size", "total_price", "unit_price", "house_type", "orientation", "floor", "year", "rooms", "living_rooms", "bathrooms"
    )

    dataDF.show(false)
    dataDF.printSchema()

    // 写入字符串到指定文件
    val writerToFile = (content: String, filePath: String) => {
      import java.io._
      // 写入到当前项目的data目录下
      val writer = new PrintWriter(new File("data/" + filePath))
      writer.write(content)
      writer.close()
    }

    val detailedStatisticsDF = dataDF.select("total_price", "unit_price")
      .agg(
        round(avg("total_price"), 2).alias("avg_total_price"),
        round(mean("total_price"), 2).alias("median_total_price"),
        round(stddev("total_price"), 2).alias("stddev_total_price"),
        round(max("total_price"), 2).alias("max_total_price"),
        round(min("total_price"), 2).alias("min_total_price"),
        round(avg("unit_price"), 2).alias("avg_unit_price"),
        round(mean("unit_price"), 2).alias("median_unit_price"),
        //        round(stddev("unit_price"), 2).alias("stddev_unit_price"),
        round(max("unit_price"), 2).alias("max_unit_price"),
        round(min("unit_price"), 2).alias("min_unit_price")
      )

    //    detailedStatisticsDF.show()
    writerToFile(detailedStatisticsDF.toJSON.rdd.collect().mkString("[",",","]"), "detailedStatisticsDF.json")

    // 每个区的房源数量
    val districtCount = dataDF.groupBy("district")
      .agg(
        round(count("district"), 2).alias("house_count"),
        round(avg("total_price"), 2).alias("avg_total_price"),
        round(avg("unit_price"), 2).alias("avg_unit_price")
      ).orderBy($"house_count".desc)
    //    districtCount.show(false)
    writerToFile(districtCount.toJSON.rdd.collect().mkString("[",",","]"), "districtCount.json")

    // 每个朝向的房源统计信息
    val orientationAnalysisDF = dataDF.groupBy("orientation")
      .agg(
        round(count("orientation"), 2).alias("house_count"),
        round(avg("total_price"), 2).alias("avg_total_price"),
        round(avg("unit_price"), 2).alias("avg_unit_price")
      )
    //    orientationAnalysisDF.show(false)
    writerToFile(orientationAnalysisDF.toJSON.rdd.collect().mkString("[",",","]"), "orientationAnalysisDF.json")

    // 每个年份的房源统计信息
    val yearAnalysisDF = dataDF.groupBy("year")
      .agg(
        round(count("year"), 2).alias("house_count"),
        round(avg("total_price"), 2).alias("avg_total_price"),
        round(avg("unit_price"), 2).alias("avg_unit_price")
      )
    //    yearAnalysisDF.show(false)
    writerToFile(yearAnalysisDF.toJSON.rdd.collect().mkString("[",",","]"), "yearAnalysisDF.json")

    // 每个楼盘的房源数量
    val housingEstateCount = dataDF.groupBy("housing_estate").count().orderBy($"count".desc)
    //    housingEstateCount.show(false)
    writerToFile(housingEstateCount.toJSON.rdd.collect().mkString("[",",","]"), "housingEstateCount.json")

    // 创建一个列，将总价映射到对应的区间
    val totalpriceRangeCol = when(col("total_price") < 100, "0-100")
      .when(col("total_price") < 200, "100-200")
      .when(col("total_price") < 300, "200-300")
      .when(col("total_price") < 400, "300-400")
      .when(col("total_price") < 500, "400-500")
      .otherwise("500+")

    // 添加新列
    val dfWithTotalPriceRange = dataDF.withColumn("total_price_range", totalpriceRangeCol)
    // 计算每个区间的统计数
    val totalPriceRangeStatsDF = dfWithTotalPriceRange.groupBy("total_price_range")
      .agg(count("total_price_range").alias("count"))
    //    totalPriceRangeStatsDF.show()
    writerToFile(totalPriceRangeStatsDF.toJSON.rdd.collect().mkString("[",",","]"), "totalPriceRangeStatsDF.json")

    // 楼层类型统计信息
    val floorDF = dataDF.groupBy("floor")
      .agg(
        count("floor").alias("count"),
        round(avg("total_price"), 2).alias("avg_total_price"),
        round(avg("unit_price"), 2).alias("avg_unit_price")
      ).orderBy($"count".desc).limit(10)
    //    floorDF.show(false)
    writerToFile(floorDF.toJSON.rdd.collect().mkString("[",",","]"), "floorDF.json")

    spark.stop()
  }
}
