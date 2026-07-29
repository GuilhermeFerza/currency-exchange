package main

import (
	"fmt"
	"io"
	"net/http"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

func main() {
	r := gin.Default()
	r.Use(cors.Default())

	r.GET("/api/coin/:id1/para/:id2", func(c *gin.Context) {
		moeda1 := c.Param("id1")
		moeda2 := c.Param("id2")

		awesomeURL := fmt.Sprintf("https://economia.awesomeapi.com.br/json/last/%s-%s", moeda1, moeda2)

		req, err := http.NewRequest("GET", awesomeURL, nil)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "erro ao montar requisicao"})
			return
		}

		client := &http.Client{}

		resp, err := client.Do(req)
		if err != nil {
			c.JSON(http.StatusBadGateway, gin.H{"erro": "ero ao consultar api externa"})
			return
		}

		defer resp.Body.Close()

		body, err := io.ReadAll(resp.Body)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "erro ao processar resposta"})
			return
		}

		c.Data(resp.StatusCode, "application/json", body)

	})

	r.Run(":8080")
}

//https://economia.awesomeapi.com.br/json/last/:moedas
