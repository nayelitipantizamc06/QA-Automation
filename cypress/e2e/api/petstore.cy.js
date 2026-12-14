
describe('API Testing - PetStore', () => {

  const baseUrl = 'https://petstore.swagger.io/v2';

  it('Debe crear, consultar, actualizar y buscar una mascota', () =>{

    cy.fixture('pet.json').then((pet) => {

      cy.request({
        method: 'POST',
        url: `${baseUrl}/pet`,
        body: pet,
        timeout: 60000,
        retryOnNetworkFailure: true,
      }).then((response) => {

        expect(response.status).to.eq(200);
        expect(response.body.id).to.eq(pet.id);
        expect(response.body.name).to.eq('Firulais');
        expect(response.body.status).to.eq('available');

      });

      cy.request({
        method: 'GET',
        url: `${baseUrl}/pet/${pet.id}`,
        timeout: 60000,
        retryOnNetworkFailure: true,
      }).then((response) => {

        expect(response.status).to.eq(200);
        expect(response.body.id).to.eq(pet.id);
        expect(response.body.name).to.eq('Firulais');

      });

      const updatedPet = {
        ...pet,
        name: 'Firulais Actualizado',
        status: 'sold'
      };

      cy.request({
        method: 'PUT',
        url: `${baseUrl}/pet`,
        body: updatedPet,
        timeout: 60000,
        retryOnNetworkFailure: true,
      }).then((response) => {

        expect(response.status).to.eq(200);
        expect(response.body.name).to.eq('Firulais Actualizado');
        expect(response.body.status).to.eq('sold');

      });

      cy.request({
        method: 'GET',
        url: `${baseUrl}/pet/findByStatus`,
        timeout: 60000,
        retryOnNetworkFailure: true,
        qs: {
          status: 'sold'
        }
      }).then((response) => {

        expect(response.status).to.eq(200);
        expect(response.body).to.be.an('array');

        const mascotaEncontrada = response.body.find(
          (item) => item.id === pet.id
        );

        expect(mascotaEncontrada).to.exist;
        expect(mascotaEncontrada.name).to.eq('Firulais Actualizado');
        expect(mascotaEncontrada.status).to.eq('sold');

      });

    });

  });

});