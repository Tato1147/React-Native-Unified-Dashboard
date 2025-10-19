import React, { useState, useEffect } from 'react'
import { StyleSheet, Text, View, ScrollView, Dimensions, ActivityIndicator } from 'react-native'
import { LineChart, BarChart, PieChart } from 'react-native-chart-kit'

const fetchDashboardData = async () => {
  
  await new Promise(resolve => setTimeout(resolve, 1500)) 

    return {
      line: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
          datasets: [{
            data: [20, 45, 28, 80, 99, 43],
              color: (opacity = 1) => `rgba(255, 165, 0, ${opacity})`
          }]
      },
      bar: {
        labels: ["A", "B", "C", "D"],
          datasets: [{
            data: [40, 65, 85, 50],
            color: (opacity = 1) => `rgba(0, 165, 255, ${opacity})`
          }]
      },
      pie: [
        { name: 'Category 1', population: 215, color: '#FF6347', legendFontColor: '#7F7F7F', legendFontSize: 15 },
        { name: 'Category 2', population: 150, color: '#3CB371', legendFontColor: '#7F7F7F', legendFontSize: 15 },
        { name: 'Category 3', population: 52, color: '#1E90FF', legendFontColor: '#7F7F7F', legendFontSize: 15 },
      ],
    }
};

const Home = () => {
  const [chartData, setChartData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchDashboardData()
        setChartData(data)
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  const chartConfig = {
    backgroundColor: '#fff',
    backgroundGradientFrom: '#fff',
    backgroundGradientTo: '#fff',
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(0, 109, 88, ${opacity})`, 
    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    style: {
      borderRadius: 16
    },
    propsForDots: {
      r: "6",
      strokeWidth: "2",
      stroke: styles.scrollView.backgroundColor
    }
  }
    
    
  const screenWidth = Dimensions.get('window').width;
  const chartWidth = screenWidth * 0.9 - 20; 
  const chartHeight = 280; // A fixed height for the charts

  if (loading) {
    return (
      <View style={[styles.scrollView, styles.loadingView]}>
        <ActivityIndicator size="large" color="#fff" />
        <Text style={styles.loadingText}>Loading Data...</Text>
      </View>
      )
  }

  return (
    <ScrollView style={styles.scrollView} contentContainerStyle={styles.contentContainer}>
      
      <Text style={styles.title}>Desa Temaram</Text>
        
        <View style={styles.box}>
          <Text style={styles.boxTitle}>Diagram Lingkaran</Text>
          {chartData && (
            <PieChart
              data={chartData.pie}
              width={chartWidth} 
              height={chartHeight}
              chartConfig={chartConfig}
              accessor="population"
              backgroundColor="transparent"
              paddingLeft="15"
              absolute
              style={styles.chartStyle}
            />
          )}
        </View>

        <View style={styles.box}>
          <Text style={styles.boxTitle}>Grafik Batang</Text>
          {chartData && (
            <BarChart
              data={chartData.bar}
              width={chartWidth}
              height={chartHeight}
              yAxisSuffix="k"
              chartConfig={chartConfig}
              verticalLabelRotation={30}
              style={styles.chartStyle}
            />
          )}
        </View>

        <View style={styles.box}>
          <Text style={styles.boxTitle}>Grafik Garis</Text>
          {chartData && (
            <LineChart
              data={chartData.line}
              width={chartWidth}
              height={chartHeight}
              yAxisSuffix="k"
              chartConfig={chartConfig}
              bezier
              style={styles.chartStyle}
            />
          )}
        </View>
        
        <View style={{height: 50}} /> 

        </ScrollView>
    )
}

export default Home

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: '#006D58', // Dark Teal Background
  },
  contentContainer: {
    alignItems: 'center',
    paddingBottom: 20,
  },
  loadingView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 15,
    color: '#fff',
    fontSize: 18,
    fontWeight: '600'
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 50,
  },
  box: {
    backgroundColor: '#fff',
    width: Dimensions.get('window').width * 0.9, 
    height: 350,
    borderRadius: 12,
    marginTop: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.30,
    shadowRadius: 4.65,
    elevation: 8,
    padding: 10,
    justifyContent: 'flex-start',
    alignItems: 'flex-start' 
  },
  boxTitle: {
    fontWeight: 'bold',
    fontSize: 18,
    color: '#333',
    marginBottom: 5,
    marginLeft: 5,
  },
  chartStyle: {
    marginVertical: 4,
    borderRadius: 10,
  }
})