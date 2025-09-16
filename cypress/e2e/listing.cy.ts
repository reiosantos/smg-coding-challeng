describe('Listing animals spec', () => {
  it('passes', () => {
    cy.visit('/listing')
      //  At-least have some data listed
      cy.get("tbody tr").should("have.lengthOf.gte", 8)
      // Get the first row and use that to search
      cy.get("tbody tr:nth-child(1)").find("td").first().invoke("text").then((text) => {

          // # Find the search box and type to search for a text of the first row
          cy.get('#search-dropdown').type(text)
          console.log(text)
          // # Should have length of 1 because the name of the dog is unique
          cy.get("tbody tr").should("have.length", 1)
      })
  })

    it('open details view', () => {
        cy.visit('/listing')
        //  At-least have some data listed
        cy.get("tbody tr").should("have.lengthOf.gte", 8)
        // # drawer should not be visible
        cy.get("#detail-drawer").should("not.exist")

        // Get the first row and use that to search
        cy.get("tbody tr:nth-child(1)").click()
        cy.get("#detail-drawer").should("exist")
        cy.get("tbody tr:nth-child(1)").find("td").first().invoke("text").then((text) => {
            cy.get("#detail-drawer #detail-name").should("have.text", text)
        })
    })
})
